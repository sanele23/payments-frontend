"use client";
import Link from "next/link";
import { useTransactions } from "@/features/transactions/hooks/useTransactions";
import { TransactionList } from "@/features/transactions/components/TransactionList";

export default function DashboardPage() {
  const { transactions, loading, error, refetch } = useTransactions();

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Your most recent payment activity
          </p>
        </div>
        <Link
          href="/payment"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          New Payment
        </Link>
      </div>

      <TransactionList
        transactions={transactions}
        loading={loading}
        error={error}
        limit={5}
        onRetry={refetch}
      />

      {!loading && !error && transactions.length > 0 && (
        <div className="mt-4 text-center">
          <Link
            href="/transactions"
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            View all transactions →
          </Link>
        </div>
      )}
    </div>
  );
}
