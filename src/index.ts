import { initLit } from "./lit";
import { mastra } from "./mastra";

async function main() {
  console.log("🚀 CallDeFAI System Initializing...");

  // Use env vars directly
  const apiKey = process.env.XAI_API_KEY!; 
  const agent = mastra.getAgent("defaiAgent");
  console.log("🧠 AI Brain Online (Grok Beta - via Mastra)");

  await initLit();
  console.log("🔐 Lit Protocol Wallet (Mock) Connected");

  console.log("✅ CallDeFAI MVP is Active and Protecting.");
}

main().catch(console.error);
