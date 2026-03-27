interface Step {
  key: string;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentKey: string;
}

export function StepIndicator({ steps, currentKey }: StepIndicatorProps) {
  const currentIndex = steps.findIndex((s) => s.key === currentKey);

  return (
    <nav aria-label="Payment steps" className="flex items-center gap-0 mb-8">
      {steps.map((step, i) => {
        const isDone = i < currentIndex;
        const isCurrent = i === currentIndex;

        return (
          <div key={step.key} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                aria-current={isCurrent ? "step" : undefined}
                className={[
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                  isDone
                    ? "bg-blue-600 text-white"
                    : isCurrent
                      ? "bg-blue-600 text-white ring-4 ring-blue-100"
                      : "bg-gray-100 text-gray-400",
                ].join(" ")}
              >
                {isDone ? "✓" : i + 1}
              </div>
              <span
                className={[
                  "text-xs font-medium",
                  isCurrent ? "text-gray-900" : isDone ? "text-blue-600" : "text-gray-400",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={[
                  "h-px w-8 mx-2 shrink-0",
                  i < currentIndex ? "bg-blue-600" : "bg-gray-200",
                ].join(" ")}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
