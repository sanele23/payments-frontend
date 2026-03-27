"use client";
import type { PaymentQuote } from "../types";
import { Button } from "@/components/ui/Button";

interface ConfirmStepProps {
  quote: PaymentQuote;
  onConfirm: () => void;
  onBack: () => void;
}

interface LineItemProps {
  label: string;
  value: string;
  bold?: boolean;
}

function LineItem({ label, value, bold = false }: LineItemProps) {
  return (
    <div
      className={`flex justify-between items-center py-2.5 ${bold ? "font-semibold text-gray-900" : "text-sm text-gray-700"}`}
    >
      <span className={bold ? "text-sm" : ""}>{label}</span>
      <span className={bold ? "text-base" : ""}>{value}</span>
    </div>
  );
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatLocal(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString()} ${currency}`;
  }
}

export function ConfirmStep({ quote, onConfirm, onBack }: ConfirmStepProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 px-5 py-3 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Payment summary
          </p>
        </div>
        <div className="px-5 divide-y divide-gray-100">
          <LineItem label="You send" value={formatUsd(quote.amountUsd)} bold />
          <LineItem
            label="Recipient gets"
            value={formatLocal(quote.amountLocal, quote.country.currency)}
            bold
          />
          <LineItem
            label="Exchange rate"
            value={`1 USD = ${quote.country.exchangeRate.toLocaleString()} ${quote.country.currency}`}
          />
          <LineItem label="Payment purpose" value={quote.purpose.label} />
          <LineItem
            label="Payout country/currency"
            value={`${quote.country.flag} ${quote.country.name} (${quote.country.currency})`}
          />
          <LineItem label="Service fee" value={formatUsd(quote.feeUsd)} />
          <div className="border-t border-gray-200 flex justify-between items-center py-3 font-bold text-gray-900">
            <span className="text-sm">Total charged to you</span>
            <span className="text-lg">{formatUsd(quote.totalUsd)}</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-xs text-amber-800">
        <strong>Before you confirm:</strong> Payments are typically delivered
        within 1–2 business days. Once submitted, this payment cannot be
        reversed.
      </div>

      <div className="flex gap-3">
        <Button
          variant="secondary"
          size="lg"
          onClick={onBack}
          className="flex-1"
        >
          ← Back
        </Button>
        <Button size="lg" onClick={onConfirm} className="flex-1">
          Confirm & Send
        </Button>
      </div>
    </div>
  );
}
