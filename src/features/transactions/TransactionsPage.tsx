"use client";
import { useTransactions } from "./hooks/useTransactions";
import { TransactionList } from "./components/TransactionList";

export default function TransactionsPage() {
  const { transactions, loading, error, refetch } = useTransactions();

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          A full record of all your USD payments
        </p>
      </div>

      <TransactionList
        transactions={transactions}
        loading={loading}
        error={error}
        onRetry={refetch}
      />
    </div>
  );
}
