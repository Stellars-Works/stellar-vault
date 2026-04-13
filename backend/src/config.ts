export const config = {
  port: Number(process.env.PORT ?? 3001),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  stellarNetwork: process.env.STELLAR_NETWORK ?? "Test SDF Network ; September 2015",
  sorobanRpcUrl:
    process.env.SOROBAN_RPC_URL ?? "https://soroban-testnet.stellar.org",
  contractId: process.env.CONTRACT_ID,
} as const;
