import { demoConfig, demoIssues, demoMetrics, demoVaults } from "../data/demo";
import { AppConfig, Metrics, OpenIssue, Vault } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "/api";

async function requestJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function getConfig(): Promise<AppConfig> {
  try {
    const response = await requestJson<{ data: AppConfig }>("/config");
    return response.data;
  } catch {
    return demoConfig;
  }
}

export async function listVaults(): Promise<{ data: Vault[]; metrics: Metrics }> {
  try {
    return await requestJson<{ data: Vault[]; metrics: Metrics }>("/vaults");
  } catch {
    return { data: demoVaults, metrics: demoMetrics };
  }
}

export async function listOpenIssues(): Promise<OpenIssue[]> {
  try {
    const response = await requestJson<{ data: OpenIssue[] }>("/open-issues");
    return response.data;
  } catch {
    return demoIssues;
  }
}

export async function createVault(payload: {
  name: string;
  tagline: string;
  summary: string;
  maintainer: string;
  repoUrl: string;
  assetCode: string;
  targetAmount: number;
}): Promise<Vault> {
  const response = await requestJson<{ data: Vault }>("/vaults", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
}

export async function sponsorVault(payload: {
  vaultId: string;
  supporter: string;
  amount: number;
}): Promise<Vault> {
  const response = await requestJson<{ data: Vault }>(
    `/vaults/${payload.vaultId}/sponsor`,
    {
      method: "POST",
      body: JSON.stringify({
        supporter: payload.supporter,
        amount: payload.amount,
      }),
    },
  );

  return response.data;
}

export async function releaseMilestone(payload: {
  vaultId: string;
  milestoneId: string;
  actor: string;
}): Promise<Vault> {
  const response = await requestJson<{ data: Vault }>(
    `/vaults/${payload.vaultId}/milestones/${payload.milestoneId}/release`,
    {
      method: "POST",
      body: JSON.stringify({ actor: payload.actor }),
    },
  );

  return response.data;
}

