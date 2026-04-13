import { Vault } from "../types";

interface VaultListProps {
  vaults: Vault[];
  selectedId: string | null;
  onSelect: (vaultId: string) => void;
}

export function VaultList({ vaults, selectedId, onSelect }: VaultListProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Vaults</h2>
        <span>{vaults.length} listed</span>
      </div>
      <div className="vault-list">
        {vaults.map((vault) => {
          const progress = Math.min(100, Math.round((vault.pledgedAmount / vault.targetAmount) * 100));

          return (
            <button
              key={vault.id}
              className={`vault-card ${selectedId === vault.id ? "selected" : ""}`}
              onClick={() => onSelect(vault.id)}
              type="button"
            >
              <div className="vault-card-top">
                <span className={`badge badge-${vault.status}`}>{vault.status}</span>
                <span>{vault.assetCode}</span>
              </div>
              <h3>{vault.name}</h3>
              <p>{vault.tagline}</p>
              <div className="progress-bar">
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className="vault-card-foot">
                <strong>
                  {vault.pledgedAmount}/{vault.targetAmount}
                </strong>
                <span>{vault.supporters} supporters</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

