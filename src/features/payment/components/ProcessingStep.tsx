import { Spinner } from "@/components/ui/Spinner";

export function ProcessingStep() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
      <Spinner size="lg" className="text-blue-600" />
      <div>
        <p className="font-semibold text-gray-900">Processing your payment</p>
        <p className="text-sm text-gray-500 mt-1">
          Securely submitting your USD payment. Do not close this page.
        </p>
      </div>
    </div>
  );
}
