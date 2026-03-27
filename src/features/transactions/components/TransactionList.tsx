import type { Transaction } from "@/lib/api";
import { TransactionCard } from "./TransactionCard";
import { Spinner } from "@/components/ui/Spinner";

interface TransactionListProps {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  limit?: number;
  onRetry?: () => void;
}

export function TransactionList({
  transactions,
  loading,
  error,
  limit,
  onRetry,
}: TransactionListProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <Spinner size="lg" />
        <span className="ml-3 text-sm">Loading transactions...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-6 text-center">
        <p className="text-red-700 text-sm font-medium">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-3 text-sm text-red-600 underline hover:text-red-800"
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  const displayed = limit ? transactions.slice(0, limit) : transactions;

  if (displayed.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-200 p-12 text-center">
        <p className="text-gray-500 text-sm font-medium">No transactions yet</p>
        <p className="text-gray-400 text-xs mt-1">
          Your payment history will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {displayed.map((tx) => (
        <TransactionCard key={tx.id} transaction={tx} />
      ))}
    </div>
  );
}
