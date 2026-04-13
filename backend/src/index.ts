import cors from "cors";
import express from "express";
import { z } from "zod";
import { config } from "./config";
import {
  createVault,
  getMetrics,
  getVault,
  listOpenIssues,
  listVaults,
  releaseMilestone,
  sponsorVault,
} from "./store/vaultStore";

const app = express();

app.use(
  cors({
    origin: config.corsOrigin,
  }),
);
app.use(express.json());

const createVaultSchema = z.object({
  name: z.string().min(3),
  tagline: z.string().min(8),
  summary: z.string().min(20),
  maintainer: z.string().min(10),
  repoUrl: z.string().url(),
  assetCode: z.string().min(3).max(12),
  targetAmount: z.number().positive(),
});

const sponsorSchema = z.object({
  supporter: z.string().min(3),
  amount: z.number().positive(),
});

const releaseSchema = z.object({
  actor: z.string().min(3),
});

app.get("/api/health", (_req, res) => {
  res.json({
    service: "stellar-drip-vault-backend",
    status: "ok",
    mode: "mocked-mvp",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/config", (_req, res) => {
  res.json({
    data: {
      stellarNetwork: config.stellarNetwork,
      sorobanRpcUrl: config.sorobanRpcUrl,
      contractId: config.contractId,
      contractMode: config.contractId ? "live" : "placeholder",
      walletMode: "mocked",
    },
  });
});

app.get("/api/vaults", (_req, res) => {
  res.json({
    data: listVaults(),
    metrics: getMetrics(),
  });
});

app.get("/api/vaults/:id", (req, res) => {
  const vault = getVault(req.params.id);
  if (!vault) {
    res.status(404).json({ error: { message: "Vault not found." } });
    return;
  }

  res.json({ data: vault });
});

app.post("/api/vaults", (req, res) => {
  const parsed = createVaultSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const vault = createVault(parsed.data);
  res.status(201).json({ data: vault });
});

app.post("/api/vaults/:id/sponsor", (req, res) => {
  const parsed = sponsorSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const vault = sponsorVault(req.params.id, parsed.data);
  if (!vault) {
    res.status(404).json({ error: { message: "Vault not found." } });
    return;
  }

  res.status(201).json({
    data: vault,
    receipt: {
      mode: "mock",
      txHash: vault.timeline[0]?.txHash,
    },
  });
});

app.post("/api/vaults/:id/milestones/:milestoneId/release", (req, res) => {
  const parsed = releaseSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const vault = releaseMilestone(req.params.id, req.params.milestoneId, parsed.data.actor);
  if (!vault) {
    res.status(404).json({ error: { message: "Vault or milestone not found." } });
    return;
  }

  res.json({
    data: vault,
    release: {
      mode: "mock",
      txHash: vault.timeline[0]?.txHash,
    },
  });
});

app.get("/api/open-issues", (_req, res) => {
  res.json({ data: listOpenIssues() });
});

app.listen(config.port, () => {
  console.log(`Stellar Drip Vault backend running on http://localhost:${config.port}`);
});
