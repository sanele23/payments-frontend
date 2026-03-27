import type { TransactionStatus } from "@/lib/api";

interface StatusBadgeProps {
  status: TransactionStatus;
}

const STATUS_CONFIG: Record<
  TransactionStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-yellow-50 text-yellow-800 ring-yellow-200",
  },
  PAID: {
    label: "Paid",
    className: "bg-blue-50 text-blue-800 ring-blue-200",
  },
  PROCESSING: {
    label: "Processing",
    className: "bg-orange-50 text-orange-800 ring-orange-200",
  },
  COMPLETED: {
    label: "Completed",
    className: "bg-green-50 text-green-800 ring-green-200",
  },
  FAILED: {
    label: "Failed",
    className: "bg-red-50 text-red-800 ring-red-200",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? {
    label: status,
    className: "bg-gray-50 text-gray-700 ring-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ring-inset ${config.className}`}
    >
      {config.label}
    </span>
  );
}
