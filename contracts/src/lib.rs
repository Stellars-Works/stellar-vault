#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, token, Address, Env, String, Vec};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum VaultStatus {
    Funding,
    ReadyToRelease,
    Building,
    Completed,
}

#[contracttype]
#[derive(Clone)]
pub struct Milestone {
    pub id: u32,
    pub title: String,
    pub amount: i128,
    pub released: bool,
}

#[contracttype]
#[derive(Clone)]
pub struct Vault {
    pub maintainer: Address,
    pub asset: Address,
    pub target_amount: i128,
    pub pledged_amount: i128,
    pub funding_deadline: u64,
    pub status: VaultStatus,
    pub milestones: Vec<Milestone>,
    pub metadata_uri: String,
}

#[contracttype]
pub enum DataKey {
    NextVaultId,
    Vault(u64),
    Contribution(u64, Address),
}

#[contract]
pub struct StellarDripVaultContract;

#[contractimpl]
impl StellarDripVaultContract {
    pub fn create_vault(
        env: Env, maintainer: Address, asset: Address, target_amount: i128, funding_deadline: u64, metadata_uri: String,
    ) -> u64 {
        maintainer.require_auth();
        assert!(target_amount > 0, "target must be positive");
        assert!(funding_deadline > env.ledger().timestamp(), "deadline must be in future");
        let next_id = env.storage().persistent().get(&DataKey::NextVaultId)
            .unwrap_or(0_u64).checked_add(1).expect("id overflow");
        let vault = Vault {
            maintainer, asset, target_amount, pledged_amount: 0, funding_deadline,
            status: VaultStatus::Funding, milestones: Vec::new(&env), metadata_uri,
        };
        env.storage().persistent().set(&DataKey::NextVaultId, &next_id);
        env.storage().persistent().extend_ttl(&DataKey::NextVaultId, 10_000, 100_000);
        save(&env, next_id, &vault);
        next_id
    }

    pub fn add_milestone(env: Env, vault_id: u64, actor: Address, title: String, amount: i128) -> u32 {
        actor.require_auth();
        let mut vault = Self::get_vault(env.clone(), vault_id);
        assert!(actor == vault.maintainer, "maintainer only");
        assert!(vault.pledged_amount == 0 && vault.status == VaultStatus::Funding, "funding started");
        assert!(env.ledger().timestamp() < vault.funding_deadline, "funding deadline reached");
        assert!(amount > 0, "amount must be positive");
        assert!(vault.milestones.len() < 32, "too many milestones");
        let total = allocation(&vault).checked_add(amount).expect("amount overflow");
        assert!(total <= vault.target_amount, "allocation exceeds target");
        let id = vault.milestones.len();
        vault.milestones.push_back(Milestone { id, title, amount, released: false });
        save(&env, vault_id, &vault);
        id
    }

    pub fn sponsor_vault(env: Env, vault_id: u64, supporter: Address, amount: i128) {
        supporter.require_auth();
        let mut vault = Self::get_vault(env.clone(), vault_id);
        assert!(vault.status == VaultStatus::Funding, "funding closed");
        assert!(env.ledger().timestamp() < vault.funding_deadline, "funding deadline reached");
        assert!(allocation(&vault) == vault.target_amount, "milestones must allocate target");
        assert!(amount > 0, "amount must be positive");
        let total = vault.pledged_amount.checked_add(amount).expect("amount overflow");
        assert!(total <= vault.target_amount, "deposit exceeds target");
        let key = DataKey::Contribution(vault_id, supporter.clone());
        let prior: i128 = env.storage().persistent().get(&key).unwrap_or(0);
        env.storage().persistent().set(&key, &prior.checked_add(amount).expect("amount overflow"));
        env.storage().persistent().extend_ttl(&key, 10_000, 100_000);
        vault.pledged_amount = total;
        if total == vault.target_amount {
            vault.status = VaultStatus::ReadyToRelease;
        }
        save(&env, vault_id, &vault);
        token::Client::new(&env, &vault.asset).transfer(
            &supporter, &env.current_contract_address(), &amount,
        );
        env.events().publish((symbol_short!("sponsor"), vault_id), amount);
    }

    pub fn release_milestone(env: Env, vault_id: u64, milestone_id: u32, actor: Address) {
        actor.require_auth();
        let mut vault = Self::get_vault(env.clone(), vault_id);
        assert!(actor == vault.maintainer, "maintainer only");
        assert!(vault.status == VaultStatus::ReadyToRelease || vault.status == VaultStatus::Building, "not funded");
        let mut milestone = vault.milestones.get(milestone_id).expect("milestone not found");
        assert!(!milestone.released, "already released");
        milestone.released = true;
        vault.milestones.set(milestone_id, milestone.clone());
        vault.status = if vault.milestones.iter().all(|m| m.released) {
            VaultStatus::Completed
        } else { VaultStatus::Building };
        save(&env, vault_id, &vault);
        token::Client::new(&env, &vault.asset).transfer(
            &env.current_contract_address(), &vault.maintainer, &milestone.amount,
        );
        env.events().publish((symbol_short!("release"), vault_id, milestone_id), milestone.amount);
    }

    pub fn refund_sponsor(env: Env, vault_id: u64, supporter: Address) -> i128 {
        supporter.require_auth();
        let mut vault = Self::get_vault(env.clone(), vault_id);
        assert!(vault.status == VaultStatus::Funding, "vault fully funded");
        assert!(env.ledger().timestamp() >= vault.funding_deadline, "deadline not reached");
        let key = DataKey::Contribution(vault_id, supporter.clone());
        let amount: i128 = env.storage().persistent().get(&key).unwrap_or(0);
        assert!(amount > 0, "no refundable contribution");
        env.storage().persistent().remove(&key);
        vault.pledged_amount = vault.pledged_amount.checked_sub(amount).expect("balance underflow");
        save(&env, vault_id, &vault);
        token::Client::new(&env, &vault.asset).transfer(
            &env.current_contract_address(), &supporter, &amount,
        );
        env.events().publish((symbol_short!("refund"), vault_id), amount);
        amount
    }

    pub fn get_vault(env: Env, vault_id: u64) -> Vault {
        env.storage().persistent().get(&DataKey::Vault(vault_id)).expect("vault not found")
    }
}

fn allocation(vault: &Vault) -> i128 {
    vault.milestones.iter().fold(0_i128, |sum, m| sum.checked_add(m.amount).expect("amount overflow"))
}

fn save(env: &Env, id: u64, vault: &Vault) {
    env.storage().persistent().set(&DataKey::Vault(id), vault);
    env.storage().persistent().extend_ttl(&DataKey::Vault(id), 10_000, 100_000);
    env.storage().instance().extend_ttl(10_000, 100_000);
}

#[cfg(test)]
mod test;
