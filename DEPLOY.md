# Crypto Dollar Basket deploy runbook (Dec 21, 2026)
Built from duplicated x402-agent-template (template remote kept), commit on main,
build passes, local unpaid POST /api/crypto-basket -> 402 amount 1000000 ($1.00),
network eip155:8453, serviceName "Crypto Dollar Basket" + tags present.
Blockers (same as casting-agent Dec 19): GitHub App create/fork repo 403;
Vercel connector team scope (list_teams empty). Needs Wilfred signed-in Chrome
via parent browser task:
1. github.com/new — owner Spacemandomains, name crypto-dollar-basket, public, no README.
   Then: cd ~/workspace/crypto-dollar-basket && GIT_SSH_COMMAND="ssh -F /home/hatch/.ssh/config -o UserKnownHostsFile=/home/hatch/.ssh/known_hosts" git push -u origin main
2. vercel.com/new — import Spacemandomains/crypto-dollar-basket, project name
   cryptodollarbasket (clean alias cryptodollarbasket.vercel.app, 404/unclaimed Dec 21).
3. Env (Production): PAY_TO_ADDRESS=0xea8B7221507d1A0549e1ab96000a54401A7fDaC1,
   X402_NETWORK=eip155:8453, SERVICE_ORIGIN=https://cryptodollarbasket.vercel.app,
   SERVICE_NAME=Crypto Dollar Basket, FACILITATOR_URL=https://facilitator.payai.network,
   CDP_API_KEY_ID/CDP_API_KEY_SECRET (Wilfred pastes; required for Bazaar cataloging).
4. Verify: home 200, /skill.md, /api/mcp, /.well-known/x402 lists /api/crypto-basket,
   unpaid POST -> 402 amount 1000000.
5. Bootstrap: ONE $1.00 own-money FirstCall purchase, cap $1.00, endpoint
   https://cryptodollarbasket.vercel.app/api/crypto-basket, after CDP keys in —
   indexes Bazaar listing. Own money, never counts as sale/customer.
