"use client";
import Link from "next/link";
import type { PaymentQuote, PaymentResult } from "../types";
import { Button } from "@/components/ui/Button";

interface SuccessStepProps {
  quote: PaymentQuote;
  result: PaymentResult;
  onSendAnother: () => void;
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(isoString));
}

export function SuccessStep({ quote, result, onSendAnother }: SuccessStepProps) {
  return (
    <div className="text-center space-y-6">
      <div className="flex flex-col items-center gap-3">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
          <svg
            className="w-7 h-7 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Payment submitted</h2>
          <p className="text-sm text-gray-500 mt-1">
            Your payment is now being processed.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-gray-100 text-left divide-y divide-gray-100">
        <div className="px-5 py-3 flex justify-between text-sm">
          <span className="text-gray-500">Amount sent</span>
          <span className="font-semibold text-gray-900">
            {formatUsd(quote.amountUsd)}
          </span>
        </div>
        <div className="px-5 py-3 flex justify-between text-sm">
          <span className="text-gray-500">Destination</span>
          <span className="font-semibold text-gray-900">
            {quote.country.flag} {quote.country.name}
          </span>
        </div>
        <div className="px-5 py-3 flex justify-between text-sm">
          <span className="text-gray-500">Purpose</span>
          <span className="font-semibold text-gray-900">
            {quote.purpose.label}
          </span>
        </div>
        <div className="px-5 py-3 flex justify-between text-sm">
          <span className="text-gray-500">Submitted at</span>
          <span className="font-semibold text-gray-900">
            {formatDate(result.submittedAt)}
          </span>
        </div>
        <div className="px-5 py-3 flex justify-between text-sm">
          <span className="text-gray-500">Reference</span>
          <span className="font-mono text-xs text-gray-700 bg-gray-50 px-2 py-0.5 rounded">
            {result.transactionId}
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-xs text-blue-800 text-left">
        <strong>What happens next:</strong> We are routing your payment to{" "}
        {quote.country.name}. You will receive an email confirmation once it is
        delivered. Estimated delivery: <strong>1–2 business days</strong>.
      </div>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          size="lg"
          onClick={onSendAnother}
          className="flex-1"
        >
          Send another
        </Button>
        <Link href="/transactions" className="flex-1">
          <Button size="lg" className="w-full">
            View transactions
          </Button>
        </Link>
      </div>
    </div>
  );
}
