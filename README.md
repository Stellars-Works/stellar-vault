# Stellar Drip Vault

Stellar Drip Vault is an open-source-ready MVP scaffold for milestone-based project funding on the Stellar ecosystem.

It is designed for grant programs, hackathon demos, and open-source applications where you want a repo that already feels like a product, but still leaves room for contributors to build the real blockchain execution path.

## What it does

- Lets maintainers publish a funding vault for an open-source project
- Shows milestones, funding progress, and release readiness
- Simulates sponsor deposits and milestone releases through a typed API
- Includes a Soroban contract scaffold for future implementation
- Ships with an open issue backlog for public contributors

## What is intentionally unfinished

- No real wallet authentication
- No live Soroban transaction submission
- No indexer or on-chain event reconciliation
- No persistent database beyond seeded in-memory data
- No production security, auth, rate limiting, or deployment hardening

That makes this a strong application/demo repo without claiming more than it delivers.

## Monorepo layout

- `frontend`: React + Vite dashboard
- `backend`: Express + TypeScript API with seeded data
- `contracts`: Soroban Rust contract scaffold
- `scripts`: placeholder deployment helpers

## Product concept

Each vault represents an open-source initiative. Supporters can back a vault, and maintainers can release milestone budgets once work is marked ready. Right now those actions are mocked locally, but the domain model matches a future Stellar implementation.

## API overview

- `GET /api/health`
- `GET /api/config`
- `GET /api/vaults`
- `GET /api/vaults/:id`
- `POST /api/vaults`
- `POST /api/vaults/:id/sponsor`
- `POST /api/vaults/:id/milestones/:milestoneId/release`
- `GET /api/open-issues`

## Local development

Prerequisites:

- Node.js 18+
- npm 9+
- Rust + Soroban CLI only if you want to extend the contract

Install:

```bash
npm run install:all
```

Run the backend:

```bash
npm run dev:backend
```

Run the frontend:

```bash
npm run dev:frontend
```

## Why this repo is useful for open source

- It has a clear product story
- The codebase is separated into frontend, backend, and contract layers
- It exposes obvious contribution seams for auth, indexing, contracts, tests, and deployment
- The docs call out what is mocked vs. what needs real implementation

## Suggested next steps

1. Replace mocked sponsor and release actions with Freighter-signed Soroban calls.
2. Add a persistent database and event indexer.
3. Gate release actions behind maintainer auth.
4. Add tests around API validation and UI workflows.
5. Deploy a real contract and publish sample testnet transactions.

