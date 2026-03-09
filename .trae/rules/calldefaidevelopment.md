---
alwaysApply: false
description: 1. SECRETS MANAGEMENT (STRICT): Always use the "Application runtime (production services)" pattern for authentication, secrets, and private keys. This strictly requires using the `@1password/sdk` package authenticated via a Service Account Token (`OP_SERVICE_ACCOUNT_TOKEN`). NEVER use the 1Password CLI, desktop app authentication, or `.env` fallbacks for core secrets. NEVER hardcode API keys or private keys.
2. AGENT ORCHESTRATION: Use the Mastra AI Framework (`@mastra/core`). All tool inputs and webhook payloads must be strictly validated using `zod`.
3. DATABASE (AIR GAP): Use SpacetimeDB v2.0.0. Modules are written in TypeScript (`spacetimedb/src`). State management must be deterministic using Reducers. No external I/O (fetch) inside Reducers.
4. WEB3 SIGNING: Use Lit Protocol v8 exclusively on the Naga network (`nagaTest`), paired with `viem@2.38.3`. Implement non-custodial signing workflows (EOA delegation to PKP and AuthContexts).
5. PRICE ORACLES: Use Chainlink CRE. Build verifiable workflows using `@chainlink/cre-sdk` and the `http` capability. All CRE execution must be built for local simulation (`cre simulate`) rather than immediate DON deployment.
6. VOICE GATEWAY: Vapi AI integrations will trigger the backend via standard HTTP POST webhooks.
---
