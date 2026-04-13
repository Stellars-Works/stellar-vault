export type VaultStatus = "funding" | "ready-to-release" | "building";
export type MilestoneStatus = "planned" | "ready" | "released";

export interface Milestone {
  id: string;
  title: string;
  summary: string;
  amount: number;
  status: MilestoneStatus;
}

export interface TimelineEntry {
  id: string;
  label: string;
  detail: string;
  createdAt: string;
  txHash?: string;
}

export interface Vault {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  maintainer: string;
  repoUrl: string;
  assetCode: string;
  targetAmount: number;
  pledgedAmount: number;
  supporters: number;
  daysLeft: number;
  status: VaultStatus;
  milestones: Milestone[];
  timeline: TimelineEntry[];
}

export interface Metrics {
  totalVaults: number;
  activeVaults: number;
  totalPledged: number;
  readyReleases: number;
}

export interface OpenIssue {
  id: string;
  title: string;
  area: "frontend" | "backend" | "contracts" | "docs";
  difficulty: "good first issue" | "medium" | "advanced";
  summary: string;
}

export interface AppConfig {
  stellarNetwork: string;
  sorobanRpcUrl: string;
  contractId?: string;
  contractMode: "placeholder" | "live";
  walletMode: "mocked";
}

