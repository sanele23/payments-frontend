import type { Transaction } from "@/lib/api";
import { StatusBadge } from "@/components/StatusBadge";

interface TransactionCardProps {
  transaction: Transaction;
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}

export function TransactionCard({ transaction: tx }: TransactionCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-semibold text-gray-900 text-sm">
            {formatCurrency(tx.amount_usd, "USD")}
          </span>
          <span className="text-gray-400 text-sm">→</span>
          <span className="text-sm text-gray-600">
            {formatCurrency(tx.amount_local, tx.currency)}
          </span>
        </div>
        <p className="text-xs text-gray-500 truncate">{tx.purpose}</p>
        <p className="text-xs text-gray-400 mt-1">{formatDate(tx.created_at)}</p>
      </div>
      <div className="shrink-0 pt-0.5">
        <StatusBadge status={tx.status} />
      </div>
    </div>
  );
}
