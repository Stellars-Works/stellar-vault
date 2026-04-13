import { useEffect, useState } from "react";
import { CreateVaultForm } from "./components/CreateVaultForm";
import { Hero } from "./components/Hero";
import { MetricsStrip } from "./components/MetricsStrip";
import { RoadmapBoard } from "./components/RoadmapBoard";
import { VaultDetail } from "./components/VaultDetail";
import { VaultList } from "./components/VaultList";
import {
  createVault,
  getConfig,
  listOpenIssues,
  listVaults,
  releaseMilestone,
  sponsorVault,
} from "./services/api";
import { AppConfig, Metrics, OpenIssue, Vault } from "./types";

function App() {
  const [config, setConfig] = useState<AppConfig | null>(null);
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [vaults, setVaults] = useState<Vault[]>([]);
  const [issues, setIssues] = useState<OpenIssue[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    async function bootstrap() {
      const [nextConfig, vaultResponse, nextIssues] = await Promise.all([
        getConfig(),
        listVaults(),
        listOpenIssues(),
      ]);

      setConfig(nextConfig);
      setMetrics(vaultResponse.metrics);
      setVaults(vaultResponse.data);
      setIssues(nextIssues);
      setSelectedId(vaultResponse.data[0]?.id ?? null);
    }

    void bootstrap();
  }, []);

  const selectedVault = vaults.find((vault) => vault.id === selectedId) ?? null;

  async function handleCreate(payload: Parameters<typeof createVault>[0]) {
    const created = await createVault(payload);
    setVaults((current) => [created, ...current]);
    setMetrics((current) =>
      current
        ? {
            ...current,
            totalVaults: current.totalVaults + 1,
            activeVaults: current.activeVaults + 1,
          }
        : current,
    );
    setSelectedId(created.id);
    setMessage("New demo vault created. This is stored by the mock backend, not on-chain.");
  }

  async function handleSponsor(vaultId: string, supporter: string, amount: number) {
    const updated = await sponsorVault({ vaultId, supporter, amount });
    setVaults((current) => current.map((vault) => (vault.id === vaultId ? updated : vault)));
    setMetrics((current) =>
      current ? { ...current, totalPledged: current.totalPledged + amount } : current,
    );
    setMessage("Mock support recorded. Replace this with a real Stellar signing flow later.");
  }

  async function handleRelease(vaultId: string, milestoneId: string, actor: string) {
    const updated = await releaseMilestone({ vaultId, milestoneId, actor });
    setVaults((current) => current.map((vault) => (vault.id === vaultId ? updated : vault)));
    setMessage("Milestone release recorded in MVP mode. Soroban verification is still TODO.");
  }

  return (
    <main className="app-shell">
      <Hero config={config} metrics={metrics} />
      <MetricsStrip metrics={metrics} />

      <section className="layout-grid">
        <VaultList vaults={vaults} selectedId={selectedId} onSelect={setSelectedId} />
        <VaultDetail
          vault={selectedVault}
          message={message}
          onSponsor={handleSponsor}
          onRelease={handleRelease}
        />
      </section>

      <section className="lower-grid">
        <CreateVaultForm onCreate={handleCreate} />
        <RoadmapBoard issues={issues} />
      </section>
    </main>
  );
}

export default App;

