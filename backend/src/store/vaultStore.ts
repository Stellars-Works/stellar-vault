import { seedIssues, seedVaults } from "../data/seed";
import { OpenIssue, TimelineEntry, Vault, VaultStatus } from "../types";

const vaults: Vault[] = JSON.parse(JSON.stringify(seedVaults));
const openIssues: OpenIssue[] = JSON.parse(JSON.stringify(seedIssues));

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

function calculateStatus(vault: Vault): VaultStatus {
  const hasReadyMilestone = vault.milestones.some((milestone) => milestone.status === "ready");

  if (vault.pledgedAmount >= vault.targetAmount && hasReadyMilestone) {
    return "ready-to-release";
  }

  if (vault.pledgedAmount >= vault.targetAmount) {
    return "building";
  }

  return "funding";
}

function appendTimeline(vault: Vault, entry: TimelineEntry): Vault {
  vault.timeline = [entry, ...vault.timeline];
  vault.status = calculateStatus(vault);
  return vault;
}

export function listVaults(): Vault[] {
  return vaults;
}

export function getVault(id: string): Vault | undefined {
  return vaults.find((vault) => vault.id === id);
}

export function createVault(payload: {
  name: string;
  tagline: string;
  summary: string;
  maintainer: string;
  repoUrl: string;
  assetCode: string;
  targetAmount: number;
}): Vault {
  const vault: Vault = {
    id: makeId("vault"),
    slug: payload.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name: payload.name,
    tagline: payload.tagline,
    summary: payload.summary,
    maintainer: payload.maintainer,
    repoUrl: payload.repoUrl,
    assetCode: payload.assetCode.toUpperCase(),
    targetAmount: payload.targetAmount,
    pledgedAmount: 0,
    supporters: 0,
    daysLeft: 30,
    status: "funding",
    milestones: [
      {
        id: "m1",
        title: "Problem framing",
        summary: "Define the first milestone scope and publish contributor notes.",
        amount: Math.round(payload.targetAmount * 0.25),
        status: "planned",
      },
      {
        id: "m2",
        title: "Prototype build",
        summary: "Ship the first implementation slice for public review.",
        amount: Math.round(payload.targetAmount * 0.35),
        status: "planned",
      },
      {
        id: "m3",
        title: "Community release",
        summary: "Polish docs, testing, and integration details for the wider community.",
        amount: Math.round(payload.targetAmount * 0.4),
        status: "planned",
      }
    ],
    timeline: [
      {
        id: makeId("timeline"),
        label: "Vault created",
        detail: "New project vault was added through the MVP create flow.",
        createdAt: new Date().toISOString(),
      }
    ],
  };

  vaults.unshift(vault);
  return vault;
}

export function sponsorVault(
  id: string,
  payload: { supporter: string; amount: number },
): Vault | undefined {
  const vault = getVault(id);
  if (!vault) {
    return undefined;
  }

  vault.pledgedAmount += payload.amount;
  vault.supporters += 1;

  return appendTimeline(vault, {
    id: makeId("timeline"),
    label: "Mock support received",
    detail: `${payload.supporter} pledged ${payload.amount} ${vault.assetCode} through the placeholder Stellar flow.`,
    createdAt: new Date().toISOString(),
    txHash: `mock-${Date.now().toString(16)}`,
  });
}

export function releaseMilestone(
  vaultId: string,
  milestoneId: string,
  actor: string,
): Vault | undefined {
  const vault = getVault(vaultId);
  if (!vault) {
    return undefined;
  }

  const milestone = vault.milestones.find((item) => item.id === milestoneId);
  if (!milestone) {
    return undefined;
  }

  if (milestone.status === "released") {
    return vault;
  }

  milestone.status = "released";

  const nextPlanned = vault.milestones.find((item) => item.status === "planned");
  if (nextPlanned) {
    nextPlanned.status = "ready";
  }

  return appendTimeline(vault, {
    id: makeId("timeline"),
    label: "Milestone release recorded",
    detail: `${actor} triggered a mocked release for "${milestone.title}".`,
    createdAt: new Date().toISOString(),
    txHash: `mock-release-${Date.now().toString(16)}`,
  });
}

export function listOpenIssues(): OpenIssue[] {
  return openIssues;
}

export function getMetrics() {
  const totalPledged = vaults.reduce((sum, vault) => sum + vault.pledgedAmount, 0);
  const activeVaults = vaults.filter((vault) => vault.status !== "building").length;
  const readyReleases = vaults.reduce(
    (sum, vault) => sum + vault.milestones.filter((item) => item.status === "ready").length,
    0,
  );

  return {
    totalVaults: vaults.length,
    activeVaults,
    totalPledged,
    readyReleases,
  };
}

