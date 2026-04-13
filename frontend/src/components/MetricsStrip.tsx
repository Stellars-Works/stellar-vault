import { Metrics } from "../types";

interface MetricsStripProps {
  metrics: Metrics | null;
}

export function MetricsStrip({ metrics }: MetricsStripProps) {
  const items = [
    { label: "Vaults", value: metrics?.totalVaults ?? "--" },
    { label: "Active", value: metrics?.activeVaults ?? "--" },
    { label: "Ready releases", value: metrics?.readyReleases ?? "--" },
    { label: "Backed total", value: metrics ? `${metrics.totalPledged}` : "--" },
  ];

  return (
    <section className="metrics-grid">
      {items.map((item) => (
        <article key={item.label} className="metric-card">
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </section>
  );
}

