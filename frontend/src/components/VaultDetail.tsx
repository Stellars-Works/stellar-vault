import { useState } from "react";
import { Vault } from "../types";

interface VaultDetailProps {
  vault: Vault | null;
  message: string | null;
  onSponsor: (vaultId: string, supporter: string, amount: number) => Promise<void>;
  onRelease: (vaultId: string, milestoneId: string, actor: string) => Promise<void>;
}

export function VaultDetail({ vault, message, onSponsor, onRelease }: VaultDetailProps) {
  const [supporter, setSupporter] = useState("community-supporter");
  const [amount, setAmount] = useState(125);
  const [actor, setActor] = useState("maintainer-review");

  if (!vault) {
    return (
      <section className="panel">
        <div className="empty-state">Select a vault to see milestones and actions.</div>
      </section>
    );
  }

  return (
    <section className="panel detail-panel">
      <div className="panel-header">
        <div>
          <h2>{vault.name}</h2>
          <p>{vault.summary}</p>
        </div>
        <a href={vault.repoUrl} target="_blank" rel="noreferrer">
          View repo
        </a>
      </div>

      {message ? <div className="message-banner">{message}</div> : null}

      <div className="detail-grid">
        <article className="subpanel">
          <h3>Mock sponsor flow</h3>
          <label>
            Supporter label
            <input value={supporter} onChange={(event) => setSupporter(event.target.value)} />
          </label>
          <label>
            Amount
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
            />
          </label>
          <button type="button" onClick={() => onSponsor(vault.id, supporter, amount)}>
            Simulate Stellar support
          </button>
        </article>

        <article className="subpanel">
          <h3>Milestone releases</h3>
          <label>
            Release actor
            <input value={actor} onChange={(event) => setActor(event.target.value)} />
          </label>
          <div className="milestone-list">
            {vault.milestones.map((milestone) => (
              <div key={milestone.id} className="milestone-card">
                <div className="milestone-head">
                  <strong>{milestone.title}</strong>
                  <span className={`badge badge-${milestone.status}`}>{milestone.status}</span>
                </div>
                <p>{milestone.summary}</p>
                <div className="milestone-foot">
                  <span>{milestone.amount} {vault.assetCode}</span>
                  <button
                    type="button"
                    disabled={milestone.status === "released"}
                    onClick={() => onRelease(vault.id, milestone.id, actor)}
                  >
                    Record release
                  </button>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      <article className="subpanel">
        <h3>Timeline</h3>
        <div className="timeline-list">
          {vault.timeline.map((entry) => (
            <div key={entry.id} className="timeline-item">
              <strong>{entry.label}</strong>
              <p>{entry.detail}</p>
              <span>{new Date(entry.createdAt).toLocaleString()}</span>
              {entry.txHash ? <code>{entry.txHash}</code> : null}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

