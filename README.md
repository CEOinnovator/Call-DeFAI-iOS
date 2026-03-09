# CallDeFAI MVP: Zero-Hallucination Vapi-to-Blockchain Bridge

> **Status**: V0.1 Alpha (Simulated Execution)
> **Goal**: Prevent the "Lobster Wilde" effect (AI mishearing "40" as "400,000") via strict Zod schemas + Deterministic Workflow.

## 🚀 Quick Start (Local Simulation)

1.  **Install & Run**:
    ```bash
    npm install
    npx tsx src/server.ts
    ```
    *Server runs on `http://localhost:3000`*

2.  **Test the Logic (Manual Simulation)**:
    Since `test-client.js` was removed for cleanup, you can manually simulate a request using `curl` (Git Bash recommended) or Postman:

    ```bash
    curl -X POST http://localhost:3000/api/vapi-webhook \
      -H "Content-Type: application/json" \
      -d '{"message": {"type": "end-of-call-report", "analysis": {"structuredData": {"action": "send", "amount": 40, "fromToken": "ethereum", "fromNetwork": "sepolia", "destination": "markus"}}, "call": {"id": "test", "customer": {"number": "000"}}}}'
    ```

    *Verifies: Integer Enforcement, Whitelist Check, CRE Oracle Fallback, Transaction Simulation.*

## 📞 How to Connect Real Vapi (Phone Call)

Since the server runs locally, Vapi cannot reach `localhost:3000` directly. You need a tunnel.

1.  **Expose Port 3000**:
    ```bash
    ngrok http 3000
    ```
2.  **Copy the URL**: e.g., `https://your-ngrok-url.ngrok-free.app`
3.  **Configure Vapi**:
    *   Go to Vapi Dashboard -> **Server URL**.
    *   Paste: `https://your-ngrok-url.ngrok-free.app/api/vapi-webhook`
4.  **Call Your Agent**:
    *   Say: *"Send 40 dollars of ethereum on sepolia to markus"*
    *   Watch your terminal logs for the simulated transaction!

## 📜 Whitepaper (V0.1 Roadmap)

See [Whitepaper_of_Call_DeFAI_Engine.md](./Whitepaper_of_Call_DeFAI_Engine.md) for the full breakdown of:
- Dual-STT "Zero-Hallucination" Verification
- Deterministic State via SpacetimeDB
- Non-Custodial Execution via Lit Protocol
- Pre-Sign Security Scanning

## 🛡️ Security Features (Active in MVP)

- **Zod Schema**: Hard-rejects decimals (no `$40.50`) and amounts `> $199`.
- **Whitelist**: Hard-rejects unknown names or raw addresses.
- **CRE Oracle**: Validates token/price before "execution".

---
*Built with Mastra + Vapi + Zod + TypeScript*
