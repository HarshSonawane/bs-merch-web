"use client";

import { FUNNEL_STEPS, type FunnelStepKey } from "@/lib/types";

type StepProgressProps = {
  current: FunnelStepKey;
};

export function StepProgress({ current }: StepProgressProps) {
  const currentIndex = FUNNEL_STEPS.findIndex((s) => s.key === current);

  return (
    <nav aria-label="Order progress" className="w-full">
      <ol className="flex items-center gap-1 sm:gap-1.5">
        {FUNNEL_STEPS.map((step, i) => {
          const done = i < currentIndex;
          const active = i === currentIndex;
          return (
            <li key={step.key} className="flex flex-1 flex-col items-center gap-1.5">
              <span
                className={[
                  "h-1 w-full rounded-full transition-colors duration-300",
                  done || active ? "bg-gold" : "bg-neutral-200",
                  active ? "ring-1 ring-flame/40 ring-offset-1" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "hidden text-[10px] font-medium uppercase tracking-wider sm:block",
                  active ? "text-ink" : "text-muted",
                ].join(" ")}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-center text-xs text-muted sm:hidden">
        Step {currentIndex + 1} of {FUNNEL_STEPS.length}:{" "}
        <span className="font-medium text-ink">
          {FUNNEL_STEPS[currentIndex]?.label}
        </span>
      </p>
    </nav>
  );
}
