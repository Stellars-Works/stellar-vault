# Architecture

## Overview

Stellar Drip Vault uses a simple three-layer structure:

1. React frontend for discovery, creation, and progress tracking
2. Express backend for mock business logic and typed API responses
3. Soroban contract scaffold for future on-chain milestone funding

## Current request flow

1. The frontend loads `GET /api/config`, `GET /api/vaults`, and `GET /api/open-issues`.
2. The backend returns seeded in-memory vaults and roadmap issues.
3. Sponsor and release actions mutate in-memory state and generate mock transaction hashes.
4. The contract folder documents the target on-chain shape, but it is not wired into the API yet.

## Why this is intentionally incomplete

The repo is meant to be open-source-first. It demonstrates product thinking, code organization, and Stellar alignment without pretending the contract and wallet flows are finished.

## Planned production architecture

- Freighter or wallet-kit authentication in the frontend
- Soroban transaction builders in a dedicated client package
- Backend verification against Stellar RPC or an indexer
- Persistent storage for vaults, milestones, release receipts, and supporter history
- Role-based maintainer permissions
- Webhooks or polling for release status reconciliation

