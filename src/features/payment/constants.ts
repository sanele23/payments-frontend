import type { Country, PaymentPurpose } from "./types";

export const COUNTRIES: Country[] = [
  {
    code: "ZW",
    name: "Zimbabwe",
    currency: "ZWG",
    flag: "🇿🇼",
    exchangeRate: 1500,
  },
  {
    code: "ZA",
    name: "South Africa",
    currency: "ZAR",
    flag: "🇿🇦",
    exchangeRate: 18,
  },
];

export const PAYMENT_PURPOSES: PaymentPurpose[] = [
  { id: "byu-pathway-tuition", label: "BYU-Pathway Tuition" },
  { id: "byu-pathway-fees", label: "BYU-Pathway Program Fees" },
  { id: "university-tuition", label: "University Tuition" },
  { id: "other-education", label: "Other Education Payment" },
];

/** Flat service fee in USD per transaction */
export const SERVICE_FEE_USD = 2.5;
