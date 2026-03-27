export type PaymentStep = "quote" | "confirm" | "processing" | "success" | "error";

export interface Country {
  code: string;
  name: string;
  currency: string;
  flag: string;
  exchangeRate: number; // units of local currency per 1 USD
}

export interface PaymentPurpose {
  id: string;
  label: string;
}

export interface PaymentQuote {
  amountUsd: number;
  country: Country;
  purpose: PaymentPurpose;
  amountLocal: number;
  feeUsd: number;
  totalUsd: number;
}

export interface PaymentResult {
  transactionId: string;
  submittedAt: string;
}
