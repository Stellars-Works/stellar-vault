use super::*;
use soroban_sdk::testutils::{Address as _, Ledger};

#[test]
fn sponsor_and_release_only_once() {
    let env = Env::default();
    env.mock_all_auths();
    let maintainer = Address::generate(&env);
    let sponsor = Address::generate(&env);
    let asset = env.register_stellar_asset_contract_v2(maintainer.clone()).address();
    token::StellarAssetClient::new(&env, &asset).mint(&sponsor, &150);
    let token = token::Client::new(&env, &asset);
    let id = env.register_contract(None, StellarDripVaultContract);
    let client = StellarDripVaultContractClient::new(&env, &id);
    env.ledger().with_mut(|l| l.timestamp = 100);
    let title = String::from_str(&env, "Delivery");
    let vault = client.create_vault(&maintainer, &asset, &100, &200, &title);
    assert!(client.try_sponsor_vault(&vault, &sponsor, &50).is_err());
    let first = client.add_milestone(&vault, &maintainer, &title, &40);
    let second = client.add_milestone(&vault, &maintainer, &title, &60);
    assert!(client.try_sponsor_vault(&vault, &sponsor, &101).is_err());
    client.sponsor_vault(&vault, &sponsor, &40);
    assert!(client.try_release_milestone(&vault, &first, &maintainer).is_err());
    assert!(client.try_add_milestone(&vault, &maintainer, &title, &1).is_err());
    client.sponsor_vault(&vault, &sponsor, &60);
    assert_eq!(token.balance(&sponsor), 50);
    assert_eq!(token.balance(&id), 100);
    assert!(client.try_release_milestone(&vault, &first, &sponsor).is_err());
    client.release_milestone(&vault, &first, &maintainer);
    assert!(client.try_release_milestone(&vault, &first, &maintainer).is_err());
    client.release_milestone(&vault, &second, &maintainer);
    assert_eq!(token.balance(&maintainer), 100);
    assert_eq!(token.balance(&id), 0);
    assert_eq!(client.get_vault(&vault).status, VaultStatus::Completed);
}

#[test]
fn incomplete_funding_refunds_each_sponsor_once() {
    let env = Env::default();
    env.mock_all_auths();
    let maintainer = Address::generate(&env);
    let sponsor = Address::generate(&env);
    let second = Address::generate(&env);
    let asset = env.register_stellar_asset_contract_v2(maintainer.clone()).address();
    let admin = token::StellarAssetClient::new(&env, &asset);
    admin.mint(&sponsor, &100);
    admin.mint(&second, &100);
    let token = token::Client::new(&env, &asset);
    let id = env.register_contract(None, StellarDripVaultContract);
    let client = StellarDripVaultContractClient::new(&env, &id);
    env.ledger().with_mut(|l| l.timestamp = 100);
    let title = String::from_str(&env, "Milestone");
    let vault = client.create_vault(&maintainer, &asset, &100, &200, &title);
    client.add_milestone(&vault, &maintainer, &title, &100);
    client.sponsor_vault(&vault, &sponsor, &10);
    client.sponsor_vault(&vault, &sponsor, &20);
    client.sponsor_vault(&vault, &second, &40);
    assert!(client.try_refund_sponsor(&vault, &sponsor).is_err());
    env.ledger().with_mut(|l| l.timestamp = 200);
    assert!(client.try_sponsor_vault(&vault, &sponsor, &1).is_err());
    assert_eq!(client.refund_sponsor(&vault, &sponsor), 30);
    assert!(client.try_refund_sponsor(&vault, &sponsor).is_err());
    assert_eq!(client.refund_sponsor(&vault, &second), 40);
    assert_eq!(token.balance(&id), 0);
    assert_eq!(token.balance(&sponsor), 100);
    assert_eq!(token.balance(&second), 100);
}
