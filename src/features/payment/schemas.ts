import { z } from "zod";

export const quoteSchema = z.object({
  amountUsd: z
    .string()
    .min(1, "Amount is required")
    .refine((v) => !isNaN(Number(v)) && Number(v) > 0, {
      message: "Enter a valid USD amount",
    })
    .refine((v) => Number(v) >= 10, {
      message: "Minimum payment is $10.00 USD",
    })
    .refine((v) => Number(v) <= 10_000, {
      message: "Maximum payment is $10,000.00 USD per transaction",
    }),
  countryCode: z.string().min(1, "Select a destination country"),
  purposeId: z.string().min(1, "Select a payment purpose"),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
