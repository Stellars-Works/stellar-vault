#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec};

#[contracttype]
#[derive(Clone)]
pub enum VaultStatus {
    Funding,
    ReadyToRelease,
    Building,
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
    pub status: VaultStatus,
    pub milestones: Vec<Milestone>,
    pub metadata_uri: String,
}

#[contracttype]
pub enum DataKey {
    NextVaultId,
    Vault(u64),
}

#[contract]
pub struct StellarDripVaultContract;

#[contractimpl]
impl StellarDripVaultContract {
    pub fn create_vault(
        env: Env,
        maintainer: Address,
        asset: Address,
        target_amount: i128,
        metadata_uri: String,
    ) -> u64 {
        maintainer.require_auth();

        if target_amount <= 0 {
            panic!("target amount must be positive");
        }

        let next_id = env
            .storage()
            .persistent()
            .get(&DataKey::NextVaultId)
            .unwrap_or(0_u64)
            + 1;

        let vault = Vault {
            maintainer,
            asset,
            target_amount,
            pledged_amount: 0,
            status: VaultStatus::Funding,
            milestones: Vec::new(&env),
            metadata_uri,
        };

        env.storage().persistent().set(&DataKey::NextVaultId, &next_id);
        env.storage().persistent().set(&DataKey::Vault(next_id), &vault);

        next_id
    }

    pub fn sponsor_vault(_env: Env, _vault_id: u64, _supporter: Address, _amount: i128) {
        panic!("TODO: implement sponsor_vault");
    }

    pub fn release_milestone(_env: Env, _vault_id: u64, _milestone_id: u32, _actor: Address) {
        panic!("TODO: implement release_milestone");
    }

    pub fn get_vault(env: Env, vault_id: u64) -> Vault {
        env.storage()
            .persistent()
            .get(&DataKey::Vault(vault_id))
            .unwrap_or_else(|| panic!("vault not found"))
    }
}

#[cfg(test)]
mod test;

