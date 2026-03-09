import { createTool } from "@mastra/core/tools";
import { z } from "zod";

// Hardcoded whitelist — replaces SpacetimeDB for MVP speed
const CONTACTS: Record<string, Record<string, string>> = {
  "markus": {
    "sepolia": "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68",
  },
  "alice": {
    "sepolia": "0x1234567890abcdef1234567890abcdef12345678",
  },
};

const isValidEthAddress = (addr: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/.test(addr);

export const whitelistLookupExecute = async ({ data }: { data: { destination: string; network: string } }) => {
    const name = data.destination.toLowerCase().trim();
    const network = data.network.toLowerCase().trim();
    const address = CONTACTS[name]?.[network];

    if (!address) {
      return { success: false, error: `Contact '${name}' not found on ${network}` };
    }

    if (!isValidEthAddress(address)) {
      return { success: false, error: `Address format invalid for ${name}` };
    }

    return { success: true, walletAddress: address };
};

export const whitelistLookup = createTool({
  id: "whitelist-lookup",
  name: "Whitelist Lookup",
  description: "Resolves a contact name to a verified blockchain address",
  inputSchema: z.object({
    destination: z.string(),
    network: z.string(),
  }),
  execute: whitelistLookupExecute,
});
