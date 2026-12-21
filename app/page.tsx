import { BRAND, SERVICES, priceFor } from "@/lib/agent-config";

// The homepage is generated from lib/agent-config.ts — add a service
// there and it appears here automatically.
export default function Home() {
  const pre = {
    background: "#f4f7fb",
    border: "1px solid #232a38",
    borderRadius: 8,
    padding: 16,
    overflowX: "auto" as const,
  };
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "64px 24px 96px", background: "linear-gradient(160deg,#eef6ff,#fff7e8)", color: "#14213d", borderRadius: 16, lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 40, margin: "0 0 8px" }}>{BRAND.name}</h1>
      <p style={{ fontSize: 20, color: "#44546a", margin: "0 0 32px" }}>{BRAND.tagline}</p>
      <p>
        Pay-per-call services for AI agents, paid in USDC on Base via the{" "}
        <a href="https://x402.org" style={{ color: "#1450b4" }} target="_blank" rel="noreferrer">
          x402 protocol
        </a>
        . No API key, no account, no subscription. Call without payment and
        you get an HTTP 402 with payment instructions; pay, retry, and the
        result is yours. Failed calls are never charged.
      </p>

      {SERVICES.map((svc) => (
        <section key={svc.slug}>
          <h2 style={{ marginTop: 40 }}>
            {svc.name} — {priceFor(svc)} per call
          </h2>
          <p>{svc.description}</p>
          <pre style={pre}>
            {`POST /api/${svc.slug}\nContent-Type: application/json\n\n${JSON.stringify(svc.inputExample, null, 2)}`}
          </pre>
          <p>Example response:</p>
          <pre style={pre}>{JSON.stringify(svc.outputExample, null, 2)}</pre>
        </section>
      ))}
    <section><h2>Add this skill to your AI Agent, MCP, or router</h2><p>Skill: <a href="/skill.md">/skill.md</a> · MCP: /api/mcp · Discovery: /.well-known/x402</p></section></main>
  );
}
