# Hackathon Submission: CallDeFAI (Convergence)

## Project Name
CallDeFAI

## 1-Line Description
AI Voice Agent that executes blockchain transactions using Chainlink CRE workflows.

## Full Project Description
CallDeFAI solves the "Lobster Wilde" problem (AI hallucinating transaction amounts) by using Chainlink CRE as a deterministic verification layer.

**The Problem**: Voice AI (like Vapi) is prone to mishearing numbers ("40" vs "400,000"). Trusting raw LLM output for crypto transfers is dangerous.
**The Solution**: CallDeFAI acts as a Zero-Hallucination Firewall. It uses a rigorous Chainlink CRE workflow to validate every transaction parameter (Amount, Token, Price) against live on-chain data before any signing occurs.

**How It Works**:
1.  **Voice Command**: User says "Send 40 dollars of ETH to Markus".
2.  **Intent Extraction**: Vapi extracts structured data (Amount: 40, Token: ETH).
3.  **CRE Verification**: A Chainlink Runtime Environment (CRE) workflow executes to fetch the real-time price of ETH/USD and calculate the exact wei amount. This ensures the dollar value matches the crypto value deterministically.
4.  **Execution**: Only if the CRE workflow succeeds does the system proceed to sign the transaction (simulated in MVP).

## How is it built?
-   **Chainlink CRE**: Defines the `price-convert.yaml` workflow to fetch token prices and compute conversion rates deterministically.
-   **Mastra**: The AI framework that orchestrates the agent and calls the CRE tool.
-   **Vapi**: Handles voice-to-text and intent extraction.
-   **Zod**: Enforces strict schema validation (integer-only inputs).
-   **TypeScript/Node.js**: The backend server processing webhooks.

## What challenges did you run into?
Integrating the synchronous nature of voice calls with the asynchronous nature of blockchain data fetching. We solved this by using the CRE CLI simulation to get instant price feedback during the call's webhook processing window. We also had to ensure the AI didn't hallucinate decimal points, which we fixed with strict Zod validation on the input schema.

## Link to Project Repo
[https://github.com/YOUR_USERNAME/CallDeFAI](https://github.com/YOUR_USERNAME/CallDeFAI)

## Chainlink Usage
We use a **Chainlink Runtime Environment (CRE) Workflow** to securely convert fiat amounts to crypto.
-   **Workflow File**: [`workflows/price-convert.yaml`](https://github.com/YOUR_USERNAME/CallDeFAI/blob/main/workflows/price-convert.yaml)
-   **Integration Code**: [`src/tools/cre-oracle.ts`](https://github.com/YOUR_USERNAME/CallDeFAI/blob/main/src/tools/cre-oracle.ts) - This tool executes the CRE workflow via CLI simulation to get trusted data for the AI agent.

## Project Demo
[LINK_TO_YOUR_VIDEO] (Record a 3-min video showing: 1. `cre workflow simulate` running in terminal. 2. `node test-client.js` showing the full flow success.)

## Chainlink Prize Tracks
-   Convergence Main Track
-   Best Use of CRE

## Sponsor Tracks
-   Mastra (AI Agent Framework)
