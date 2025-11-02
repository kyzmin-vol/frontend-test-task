import clsx from "clsx";

/**
 * Stepper with 3 steps
 * Props:
 *  - current: 1 | 2 | 3
 *  - steps: string[] 
 */
export default function Stepper({ current = 1, steps = ["Step 1", "Step 2", "Step 3"] }) {
  const cur = Math.min(Math.max(current, 1), steps.length);

  return (
    <nav aria-label="Progress" className="w-full">
      <ol className="flex justify-center items-center gap-4">
        {steps.map((label, idx) => {
          const stepNumber = idx + 1;
          const isCompleted = stepNumber < cur;
          const isCurrent = stepNumber === cur;
          const isUpcoming = stepNumber > cur;

          return (
            <li key={label} className="flex items-center min-w-0">
              {/* Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={clsx(
                    "relative flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white",
                    isCompleted && "border-purple-800 text-purple-800",
                    isCurrent && "border-purple-800 text-purple-800",
                    isUpcoming && "border-purple-200 text-purple-300"
                  )}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : (
                    <span className="text-sm font-semibold">{stepNumber}</span>
                  )}
                </div>
                <span
                  className={clsx(
                    "mt-2 text-sm text-center",
                    isCompleted && "text-purple-900",
                    isCurrent && "text-purple-900",
                    isUpcoming && "text-purple-300"
                  )}
                >
                  {label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function CheckIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 0 1 0 1.414l-7.25 7.25a1 1 0 0 1-1.414 0l-3-3a1 1 0 1 1 1.414-1.414l2.293 2.293 6.543-6.543a1 1 0 0 1 1.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}