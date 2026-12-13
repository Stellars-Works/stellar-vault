#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
identity="smoke-test"
# Disposable testnet identity only; do not print or export its secret.
stellar keys generate "$identity" --network testnet --fund
account=$(stellar keys address "$identity")
asset=$(cd testnet && node --input-type=module -e 'import {Asset, Networks} from "@stellar/stellar-sdk"; console.log(Asset.native().contractId(Networks.TESTNET))')
contract=$(stellar contract deploy --source "$identity" --network testnet --wasm "contracts/target/wasm32v1-none/release/stellar_drip_vault_contract.wasm")
[[ "$contract" =~ ^C[A-Z2-7]{55}$ ]]
echo "Testnet contract: $contract"
echo "Commit: $(git rev-parse HEAD)"
deadline=$(( $(date +%s) + 3600 ))
invoke() {
  stellar contract invoke --id "$contract" --source "$identity" --network testnet -- "$@"
}
id=$(invoke create_vault --maintainer "$account" --asset "$asset" --target_amount 10000000 --funding_deadline "$deadline" --metadata_uri "https://github.com/Stellars-Works/stellar-vault" | tr -d '"\r\n')
milestone=$(invoke add_milestone --vault_id "$id" --actor "$account" --title "Smoke milestone" --amount 10000000 | tr -d '"\r\n')
invoke sponsor_vault --vault_id "$id" --supporter "$account" --amount 10000000
invoke release_milestone --vault_id "$id" --milestone_id "$milestone" --actor "$account"
invoke get_vault --vault_id "$id"
echo "Testnet lifecycle smoke commands completed for $contract"
