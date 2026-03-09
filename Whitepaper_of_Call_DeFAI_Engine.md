# Whitepaper of Call DeFAI Engine
## Conversational Companion Agents for Web3: The Path to Production

CallDeFAI transitions from a hackathon MVP to a Beta-ready, user-facing product by implementing a rigorous "Zero-Hallucination" verification chain. This whitepaper outlines the architecture for a trustless, voice-activated blockchain agent.

---

### 1. Dual-STT "Zero-Hallucination" Verification
**The Core Security Guarantee**: V0 relies on a single point of failure (Vapi STT). V0.1 implements a secondary verification layer to eliminate prompt injection attacks.

*   **Implementation**: Introduce a secondary, blind Speech-to-Text layer using the **ElevenLabs API** (`elevenlabs-stt.ts`).
*   **Mechanism**: The system downloads the Vapi audio recording post-call and runs it through a deterministic, regex-based extraction (`deterministic-extractor.ts`) on the raw transcript. A pure TypeScript comparator (`stt-comparator.ts`) strictly matches the Vapi JSON payload against this regex extraction field-by-field.
*   **Goal**: Completely eliminate the prompt-injection surface area by ensuring no LLM is used in the verification layer. Any mismatch results in a hard pipeline rejection.

### 2. Deterministic State via SpacetimeDB
**Persistent Memory**: V0 mocks the whitelist and logging. V0.1 implements live, deterministic state using **SpacetimeDB (v2.0.0)**.

*   **Subscription Gate**: Implement the `verify_subscriber` reducer. The Vapi webhook validates the `call.customer.number` against the subscribers table before triggering any workflows.
*   **Air-Gapped Whitelist**: Implement the `verify_whitelist` reducer. The system queries the contacts table to resolve spoken names to on-chain addresses, strictly rejecting partial matches and validating address formats via regex.
*   **Audit Logging**: Implement `log_transaction` and `update_transaction_status` reducers to write immutable logs to a `transaction_log` table at every pass/fail gate in the pipeline, ensuring zero silent failures.

### 3. Non-Custodial Execution via Lit Protocol
**Cryptographic Signing**: V0 simulates execution via console logs. V0.1 implements actual signing on the **Naga testnet**.

*   **Mechanism**: Utilize **Lit Protocol v8 Server Sessions**. The backend uses an EOA (stored in 1Password) strictly as an identity credential (Backend Session Key) to request signatures from a user-owned **PKP (Programmable Key Pair)**.
*   **Authorization**: Access is authorized via a passkey-generated `delegationAuthSig`.
*   **Setup**: Scripts (`scripts/setup-pkp.ts`) will mint a real PKP wallet on Naga, create the delegation from the PKP to the Backend Session Key, and seed the SpacetimeDB `user_pkp` table.

### 4. Pre-Sign Security Scanning
**Risk Mitigation**: V0 skips address risk scanning. V0.1 integrates external security layers.

*   **Implementation**: Integrate the **GoPlus Labs Malicious Address API** (`goplus-scanner.ts`).
*   **Mechanism**: Before Lit Protocol signs any transaction, the resolved destination address is scanned for AML flags, sanctions, and known fraud. The system "fails closed" if the API is unreachable or returns an error.

### 5. Multi-Chain Routing
**Network Expansion**: V0 stubs out non-EVM chains. V0.1 implements native execution workflows.

*   **Solana Devnet**: Un-stub the `devnet.ts` workflow. Integrate `@solana/web3.js` and configure GoPlus Labs for Solana address risk scanning. Update the Lit Signer to handle Solana transaction signing via the PKP.
*   **Bitcoin Testnet**: Un-stub the `testnet.ts` workflow. Integrate `bitcoinjs-lib` or `psbt` for transaction construction, utilizing Lit Protocol's ECDSA signature capabilities for Bitcoin UTXO signing.

### 6. "Swap" Intent Expansion
**DeFi Capabilities**: V0 is limited to `action: "send"`. V0.1 introduces conversational DEX routing.

*   **Implementation**: Expand the Zod schema (`vapi-payload.ts`) and Mastra Router (`router.ts`) to support `action: "swap"`.
*   **Mechanism**: Integrate DEX aggregators (e.g., **1inch API** for EVM, **Jupiter API** for Solana).
*   **Security**: The deterministic regex extractor must be updated to parse requested tokens, and strict slippage parameters must be enforced at the database level to prevent sandwich attacks during the voice-to-execution latency window.
