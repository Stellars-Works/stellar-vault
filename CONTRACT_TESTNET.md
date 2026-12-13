# Soroban escrow upgrade

A maintainer must configure milestones whose amounts sum to the funding target before sponsorship. Sponsors transfer real tokens to escrow; only the maintainer may release a milestone once the full target is funded. Incomplete funding is refundable by individual sponsors after the funding deadline. Independent milestone verification is not implemented; do not use with real funds.

This change targets a fresh testnet deployment, not an in-place upgrade of existing state. Amounts are integers in the token's smallest units. Use trusted standard Stellar asset contracts only.

## Verification

Run `cargo test --manifest-path contracts/Cargo.toml` from the repository root. Review the token balance assertions and negative cases before deploying.

The frontend and backend remain local demo flows; they are not connected to this contract yet. No deployment or testnet transaction is claimed. Before any real-fund usage, address storage TTL extension/restoration, contract security review, and wallet integration. Tests added in this branch have not been independently executed at authoring time.
