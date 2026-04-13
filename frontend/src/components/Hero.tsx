import { AppConfig, Metrics } from "../types";

interface HeroProps {
  config: AppConfig | null;
  metrics: Metrics | null;
}

export function Hero({ config, metrics }: HeroProps) {
  return (
    <section className="hero-card">
      <div>
        <p className="eyebrow">Open source funding MVP on Stellar</p>
        <h1>Stellar Drip Vault</h1>
        <p className="hero-copy">
          Fund open-source milestones, track release readiness, and leave the real
          Soroban execution path open for contributors to build.
        </p>
      </div>

      <div className="hero-stack">
        <div className="status-tile">
          <span>Network</span>
          <strong>{config?.stellarNetwork ?? "Loading..."}</strong>
        </div>
        <div className="status-tile">
          <span>Contract mode</span>
          <strong>{config?.contractMode ?? "placeholder"}</strong>
        </div>
        <div className="status-tile">
          <span>Total pledged</span>
          <strong>{metrics ? `${metrics.totalPledged} units` : "..."}</strong>
        </div>
      </div>
    </section>
  );
}

