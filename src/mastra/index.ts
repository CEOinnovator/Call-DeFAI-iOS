import { Mastra } from "@mastra/core/mastra";
import { creOracle } from "../tools/cre-oracle";
import { whitelistLookup } from "../tools/whitelist";
import { sendWorkflow } from "../workflows/send-workflow";

export const mastra = new Mastra({
  tools: {
    "cre-price-oracle": creOracle,
    "whitelist-lookup": whitelistLookup,
  },
  workflows: {
    "send-workflow": sendWorkflow,
  },
});
