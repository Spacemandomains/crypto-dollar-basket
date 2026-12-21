export interface ServiceDef {
  slug: string; name: string; serviceName: string; tags: string[];
  description: string; priceEnv: string; defaultPrice: string;
  inputExample: Record<string, unknown>;
  inputSchema: Record<string, { type: string; description: string }>;
  inputRequired: string[]; outputExample: Record<string, unknown>;
}
export const SERVICES: ServiceDef[] = [{
  slug: "crypto-basket",
  name: "Crypto Dollar Basket — one $1 token research job",
  serviceName: "Crypto Dollar Basket",
  tags: ["crypto research", "token verdict", "rug check", "watchlist scan", "deep report"],
  description: "One $1 crypto research job for AI agents: crypto search, Token Verdict rug gate, watchlist scan and deep report chained in a single call — 20 research steps for $1.00 (avg $0.05/step) instead of 20 penny calls. Send a Base token address, get verdict, grade, score, top risks, liquidity, holders, price context, peer watchlist scan and a written deep summary. No data = not charged. $1.00/job, no API key.",
  priceEnv: "PRICE_CRYPTO_BASKET", defaultPrice: "$1.00",
  inputExample: { address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", chain: "base", query: "USDC Base latest" },
  inputSchema: {
    address: { type: "string", description: "Base token contract address to research." },
    chain: { type: "string", description: "Optional, only base supported." },
    query: { type: "string", description: "Optional search focus for the crypto-search step." },
    watchlist: { type: "array", description: "Optional up to 9 extra Base addresses to scan alongside." },
  },
  inputRequired: ["address"],
  outputExample: { job: "crypto-dollar-basket", priceUsd: 1.0, stepsRun: 20, verdict: "clean", grade: "B", score: 88, summary: "Deep summary of the token." },
}];
export function getService(slug: string): ServiceDef { const s=SERVICES.find(x=>x.slug===slug); if(!s) throw new Error(`Unknown service ${slug}`); return s; }
export function priceFor(svc: ServiceDef): string { return process.env[svc.priceEnv] ?? svc.defaultPrice; }
export function serviceOrigin(): string { return (process.env.SERVICE_ORIGIN ?? "https://cryptodollarbasket.vercel.app").replace(/\/$/, ""); }
export const BRAND = { name: process.env.SERVICE_NAME ?? "Crypto Dollar Basket", tagline: process.env.SERVICE_TAGLINE ?? "One $1 token research job for AI agents: search, verdict, watchlist, deep report — 20 steps, one dollar." };
