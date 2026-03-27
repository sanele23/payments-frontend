"use client";
import { useState } from "react";
import type { PaymentStep, PaymentQuote, PaymentResult } from "../types";
import { initiatePayment } from "@/lib/api";

interface UsePaymentFlowResult {
  step: PaymentStep;
  quote: PaymentQuote | null;
  result: PaymentResult | null;
  submitError: string | null;
  setQuote: (quote: PaymentQuote) => void;
  confirmPayment: () => Promise<void>;
  reset: () => void;
}

export function usePaymentFlow(): UsePaymentFlowResult {
  const [step, setStep] = useState<PaymentStep>("quote");
  const [quote, setQuoteState] = useState<PaymentQuote | null>(null);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const setQuote = (q: PaymentQuote) => {
    setQuoteState(q);
    setStep("confirm");
  };

  const confirmPayment = async () => {
    if (!quote) return;
    setStep("processing");
    setSubmitError(null);
    try {
      const res = await initiatePayment({
        amount_usd: quote.amountUsd,
        country_code: quote.country.code,
        purpose: quote.purpose.label,
      });
      setResult({
        transactionId: res.transaction_id,
        submittedAt: res.submitted_at,
      });
      setStep("success");
    } catch {
      setSubmitError(
        "We couldn't submit your payment. Your card was not charged. Please try again."
      );
      setStep("error");
    }
  };

  const reset = () => {
    setStep("quote");
    setQuoteState(null);
    setResult(null);
    setSubmitError(null);
  };

  return { step, quote, result, submitError, setQuote, confirmPayment, reset };
}
