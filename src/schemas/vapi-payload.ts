import { z } from "zod";

// V0 MVP: send only, integer only, strict enum
export const SendPayloadSchema = z.object({
  action: z.literal("send"),
  amount: z.number().int().positive().max(199), // Lobster Wilde prevention: integer only, under $199
  fromToken: z.string().transform(s => s.toLowerCase()),
  fromNetwork: z.enum(["sepolia", "devnet", "testnet"]),
  destination: z.string().transform(s => s.toLowerCase().trim()),
});

// Vapi end-of-call-report envelope
export const VapiWebhookSchema = z.object({
  message: z.object({
    type: z.literal("end-of-call-report"),
    analysis: z.object({
      structuredData: SendPayloadSchema,
    }),
    artifact: z.object({
      recordingUrl: z.string().url().optional(), // optional for MVP
    }),
    transcript: z.string().optional(),
    call: z.object({
      id: z.string(),
      customer: z.object({
        number: z.string(),
      }),
    }),
  }),
});

export type SendPayload = z.infer<typeof SendPayloadSchema>;
export type VapiWebhook = z.infer<typeof VapiWebhookSchema>;
