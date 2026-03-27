import Link from "next/link";

// This page is shown when a user lands on /payment/confirmation directly
// (e.g. after being redirected by a webhook or external flow).
// The payment details should be passed via query params or session in production.
export default function PaymentConfirmationPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center space-y-6">
        <div className="flex justify-center">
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
        </div>

        <div>
          <h1 className="text-xl font-bold text-gray-900">Payment submitted</h1>
          <p className="text-sm text-gray-500 mt-2">
            Your USD payment is being routed. We'll send you an email once it
            has been delivered.
          </p>
        </div>

        <div className="rounded-xl bg-blue-50 border border-blue-100 px-4 py-3 text-xs text-blue-800 text-left">
          <strong>What happens next:</strong> Your payment is now queued with
          our local provider. Estimated delivery is{" "}
          <strong>1–2 business days</strong>. You can track its status in your
          transaction history.
        </div>

        <div className="flex gap-3">
          <Link href="/transactions" className="flex-1">
            <span className="block w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors text-center">
              View transactions
            </span>
          </Link>
          <Link href="/payment" className="flex-1">
            <span className="block w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-lg transition-colors text-center">
              Send another
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
