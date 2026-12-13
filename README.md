# Stellar Drip Vault

Milestone-based funding for open-source projects on Stellar. Maintainers create a funding vault and allocate milestones. Sponsors escrow XLM, maintainers release funds only after full funding, and sponsors can reclaim their own deposits if a deadline expires before the target is met.

## Try the testnet application

The Soroban contract supports real standard-token transfers and requires authorization for state-changing operations. The dedicated `testnet/` interface connects to Freighter, prepares and signs transactions, submits to Stellar testnet RPC, polls for confirmation, and reads contract state.

1. Install stable Rust, Node.js 22, Stellar CLI and Freighter.
2. Create a fresh testnet-only identity: `stellar keys generate demo --network testnet --fund`.
3. Deploy: `bash scripts/deploy-testnet.sh demo`.
4. Start the UI: `cd testnet && npm install && npm run dev`.
5. Connect a funded Freighter testnet wallet and enter the deployed contract ID.

See [TESTNET.md](TESTNET.md) for details. Use test XLM only. Amounts are stroops (10,000,000 = 1 XLM).

## Repository layout

- `contracts/`: Soroban Rust implementation and lifecycle tests.
- `testnet/`: dedicated testnet wallet interface.
- `frontend/`, `backend/`: original local demo dashboard and API (not on-chain data).
- `scripts/`: contract test and testnet deployment helpers.
- `.github/workflows/`: automated verification and testnet smoke deployment.

## Verification

Run `bash scripts/test-contract.sh` and `npm install --prefix testnet && npm run build --prefix testnet`. Review [GitHub Actions](https://github.com/Stellars-Works/stellar-vault/actions) for actual build results. Testnet smoke runs use fresh faucet-funded identities and record the contract ID and operation results in workflow logs; a queued or failed run is not deployment evidence.

## Contribution roadmap

Independent milestone approval, funding event indexing and a dashboard backed by contract state. Contributions should include tests or reproducible verification steps. Clearly distinguish local demo data, simulated reads and confirmed transactions.

## Limitations

Experimental testnet software, not audited or appropriate for mainnet funds. Long-lived state may require storage TTL maintenance and restoration. Milestone approval is controlled by the maintainer, not independently verified. Browser wallet end-to-end verification and a production deployment are not claimed.
