export async function GET(){const body=`# Crypto Dollar Basket — skill
One $1 token research job for AI agents: crypto search -> Token Verdict rug gate -> watchlist scan -> deep report, chained in a single call. 20 research steps for $1.00 (avg $0.05/step) instead of 20 penny calls.
## When to use
Your agent is about to trade, list, or answer about a Base token and needs the whole job done, not one penny lookup.
## Price
**$1.00 per job**, USDC on Base via x402, no API key. No data = not charged.
## Doors
- Agent payment: POST https://cryptodollarbasket.vercel.app/api/crypto-basket
- MCP: https://cryptodollarbasket.vercel.app/api/mcp (tools: basket_info, crypto_basket_plan; MCP cannot collect payment, paid job runs via x402)
- Discovery: https://cryptodollarbasket.vercel.app/.well-known/x402 and /openapi.json
## Input
{ address, chain?, query?, watchlist? } — address required (Base token contract).
`;return new Response(body,{headers:{"Content-Type":"text/markdown; charset=utf-8"}});}
