import { OpenIssue, Vault } from "../types";

export const seedVaults: Vault[] = [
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
      },
      {
        id: "t2",
        label: "Milestone marked ready",
        detail: "The docs audit scope was prepared for first release review.",
        createdAt: "2026-04-08T13:00:00.000Z",
      }
    ],
  },
  {
    id: "vault-2",
    slug: "wallet-observability-kit",
    name: "Wallet Observability Kit",
    tagline: "Instrumentation and health tooling for Stellar app teams.",
    summary:
      "A toolkit for tracking wallet reliability, RPC health, and user drop-off during signing flows.",
    maintainer: "GOBSERVE5QXVWZ2KRA4XJUDK2MKH6TZS55T6R2Q6FQ6M4SME",
    repoUrl: "https://github.com/example/wallet-observability-kit",
    assetCode: "USDC",
    targetAmount: 2200,
    pledgedAmount: 2200,
    supporters: 31,
    daysLeft: 9,
    status: "ready-to-release",
    milestones: [
      {
        id: "m1",
        title: "Error taxonomy",
        summary: "Normalize wallet and RPC failures into stable categories.",
        amount: 500,
        status: "released",
      },
      {
        id: "m2",
        title: "Dashboard event schema",
        summary: "Define typed telemetry payloads for client and server health.",
        amount: 700,
        status: "ready",
      },
      {
        id: "m3",
        title: "Maintainer metrics UI",
        summary: "Add a dashboard to inspect event trends and failure hotspots.",
        amount: 1000,
        status: "planned",
      }
    ],
    timeline: [
      {
        id: "t1",
        label: "Funding target hit",
        detail: "Supporters fully backed the vault target in USDC.",
        createdAt: "2026-04-09T11:45:00.000Z",
      }
    ],
  }
];

export const seedIssues: OpenIssue[] = [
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
  },
  {
    id: "issue-3",
    title: "Implement create_vault contract entrypoint",
    area: "contracts",
    difficulty: "advanced",
    summary: "Finish the Soroban state model for vault creation, sponsors, and milestone tracking.",
  },
  {
    id: "issue-4",
    title: "Write contribution guide for first-time grant contributors",
    area: "docs",
    difficulty: "good first issue",
    summary: "Improve onboarding for developers who want to help extend the mocked MVP.",
  }
];

