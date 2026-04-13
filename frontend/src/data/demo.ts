import { AppConfig, Metrics, OpenIssue, Vault } from "../types";

export const demoConfig: AppConfig = {
  stellarNetwork: "Test SDF Network ; September 2015",
  sorobanRpcUrl: "https://soroban-testnet.stellar.org",
  contractMode: "placeholder",
  walletMode: "mocked",
};

export const demoVaults: Vault[] = [
  {
    id: "vault-1",
    slug: "docs-rebuild",
    name: "Open Docs Rebuild",
    tagline: "Rebuild contributor docs for a growing SDK ecosystem.",
    summary:
      "A community-maintained docs vault that funds onboarding guides, migration notes, and multilingual contributor content.",
    maintainer: "GBUILDERSDOCS7QYH43X5X4TQ2P6A3YQ77Z7A7XZQAAQY2JH4PQ",
    repoUrl: "https://github.com/example/open-docs-rebuild",
    assetCode: "XLM",
    targetAmount: 1500,
    pledgedAmount: 860,
    supporters: 24,
    daysLeft: 18,
    status: "funding",
    milestones: [
      {
        id: "m1",
        title: "Information architecture pass",
        summary: "Audit the current docs and group pages by contributor journey.",
        amount: 300,
        status: "ready",
      },
      {
        id: "m2",
        title: "New quickstart content",
        summary: "Ship clearer setup guides for new developers and grant participants.",
        amount: 450,
        status: "planned",
      },
      {
        id: "m3",
        title: "Localization starter pack",
        summary: "Prepare translation workflow, glossary, and review checklist.",
        amount: 350,
        status: "planned",
      }
    ],
    timeline: [
      {
        id: "t1",
        label: "Vault published",
        detail: "Initial vault created with three milestones and a public roadmap.",
        createdAt: "2026-04-02T09:20:00.000Z",
      }
    ],
  }
];

export const demoMetrics: Metrics = {
  totalVaults: 2,
  activeVaults: 2,
  totalPledged: 3060,
  readyReleases: 2,
};

export const demoIssues: OpenIssue[] = [
  {
    id: "issue-1",
    title: "Add Freighter wallet connect flow",
    area: "frontend",
    difficulty: "medium",
    summary: "Replace mocked supporter identity with real wallet access and network checks.",
  },
  {
    id: "issue-2",
    title: "Verify release transactions against Soroban RPC",
    area: "backend",
    difficulty: "advanced",
    summary: "Accept a transaction hash and reconcile milestone release status from chain data.",
  }
];
