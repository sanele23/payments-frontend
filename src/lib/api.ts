// API integration layer — replace mock implementations with real fetch calls

export type TransactionStatus =
  | "PENDING"
  | "PAID"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export interface Transaction {
  id: string;
  amount_usd: number;
  amount_local: number;
  currency: string;
  country_code: string;
  country_name: string;
  purpose: string;
  status: TransactionStatus;
  created_at: string;
}

export interface InitiatePaymentPayload {
  amount_usd: number;
  country_code: string;
  purpose: string;
}

export interface InitiatePaymentResult {
  transaction_id: string;
  status: TransactionStatus;
  submitted_at: string;
}

export async function fetchTransactions(): Promise<Transaction[]> {
  // TODO: replace with real API call — GET /api/v1/transactions
  await new Promise((res) => setTimeout(res, 800));
  return [
    {
      id: "tx1",
      amount_usd: 100,
      amount_local: 150000,
      currency: "ZWG",
      country_code: "ZW",
      country_name: "Zimbabwe",
      purpose: "BYU-Pathway Tuition",
      status: "COMPLETED",
      created_at: new Date().toISOString(),
    },
    {
      id: "tx2",
      amount_usd: 50,
      amount_local: 900,
      currency: "ZAR",
      country_code: "ZA",
      country_name: "South Africa",
      purpose: "BYU-Pathway Tuition",
      status: "PROCESSING",
      created_at: new Date(Date.now() - 86_400_000).toISOString(),
    },
    {
      id: "tx3",
      amount_usd: 20,
      amount_local: 30000,
      currency: "ZWG",
      country_code: "ZW",
      country_name: "Zimbabwe",
      purpose: "BYU-Pathway Tuition",
      status: "FAILED",
      created_at: new Date(Date.now() - 2 * 86_400_000).toISOString(),
    },
  ];
}

export async function initiatePayment(
  payload: InitiatePaymentPayload
): Promise<InitiatePaymentResult> {
  // TODO: replace with real API call — POST /api/v1/payments
  await new Promise((res) => setTimeout(res, 1500));
  return {
    transaction_id: `TX${Date.now()}`,
    status: "PENDING",
    submitted_at: new Date().toISOString(),
  };
}
