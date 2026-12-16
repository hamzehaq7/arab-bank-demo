import { Check } from "lucide-react";

const STEPS = ["Documents", "AI Analysis", "Credit Decision"];

export default function FlowSteps({ current }: { current: 0 | 1 | 2 }) {
  return (
    <nav aria-label="Application progress" className="no-print">
      <ol className="flex items-center gap-2 text-[13px]">
        {STEPS.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label} className="flex items-center gap-2">
              <span
                aria-current={active ? "step" : undefined}
                className={`flex items-center gap-2 whitespace-nowrap font-medium ${
                  active ? "text-ink" : done ? "text-ink-2" : "text-subtle"
                }`}
              >
                <span
                  className={`flex size-5 items-center justify-center rounded-full text-[11px] tabular-nums ${
                    done
                      ? "bg-brand text-white"
                      : active
                        ? "bg-ink text-white"
                        : "border border-line bg-surface text-subtle"
                  }`}
                >
                  {done ? <Check className="size-3" strokeWidth={3} aria-hidden /> : i + 1}
                </span>
                <span className={active ? "" : "max-sm:sr-only"}>{label}</span>
              </span>
              {i < STEPS.length - 1 && (
                <span aria-hidden className={`h-px w-6 sm:w-10 ${done ? "bg-brand" : "bg-line"}`} />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
