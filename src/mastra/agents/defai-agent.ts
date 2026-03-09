import { Agent } from "@mastra/core/agent";
import { createXai } from "@ai-sdk/xai";

const xai = createXai({
  apiKey: process.env.XAI_API_KEY,
});

export const defaiAgent = new Agent({
  name: "CallDeFAI-Protector",
  instructions: "Analyze Web3 requests. High speed. Zero hallucination.",
  model: xai("grok-beta"), // Updated to correct model ID format if needed, kept generic for now
});
