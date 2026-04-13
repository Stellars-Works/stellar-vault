# Deployment Notes

This repository is not deployment-ready yet.

Current gaps:

- No production environment management
- No real Soroban contract deployment automation
- No persistent data store
- No containerization
- No secrets management

Recommended deployment roadmap:

1. Deploy the backend to Railway, Render, or Fly.io.
2. Deploy the frontend to Vercel or Netlify.
3. Deploy the Soroban contract to Stellar testnet.
4. Store contract ID, RPC URL, and network passphrase in environment variables.
5. Add release verification before enabling maintainer payout actions in the UI.

