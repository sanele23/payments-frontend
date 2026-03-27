"use client";
import { usePaymentFlow } from "./hooks/usePaymentFlow";
import { StepIndicator } from "./components/StepIndicator";
import { QuoteStep } from "./components/QuoteStep";
import { ConfirmStep } from "./components/ConfirmStep";
import { ProcessingStep } from "./components/ProcessingStep";
import { SuccessStep } from "./components/SuccessStep";
import { Button } from "@/components/ui/Button";

const STEPS = [
  { key: "quote", label: "Quote" },
  { key: "confirm", label: "Confirm" },
  { key: "success", label: "Done" },
];

export default function PaymentPage() {
  const { step, quote, result, submitError, setQuote, confirmPayment, reset } =
    usePaymentFlow();

  const showStepIndicator =
    step === "quote" || step === "confirm" || step === "success";

  const stepIndicatorKey =
    step === "processing" ? "confirm" : step === "error" ? "confirm" : step;

  return (
    <div className="max-w-lg mx-auto py-10 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Send a Payment</h1>
        <p className="text-sm text-gray-500 mt-1">
          Cross-border USD payments to Africa — secure and simple.
        </p>
      </div>

      {showStepIndicator && (
        <StepIndicator steps={STEPS} currentKey={stepIndicatorKey} />
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        {step === "quote" && <QuoteStep onNext={setQuote} />}

        {step === "confirm" && quote && (
          <ConfirmStep
            quote={quote}
            onConfirm={confirmPayment}
            onBack={reset}
          />
        )}

        {step === "processing" && <ProcessingStep />}

        {step === "success" && quote && result && (
          <SuccessStep
            quote={quote}
            result={result}
            onSendAnother={reset}
          />
        )}

        {step === "error" && (
          <div className="space-y-4 text-center py-6">
            <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mx-auto">
              <svg
                className="w-7 h-7 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-gray-900">Payment failed</p>
              {submitError && (
                <p className="text-sm text-gray-500 mt-1">{submitError}</p>
              )}
            </div>
            <Button onClick={reset} variant="secondary" size="lg">
              Start over
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
