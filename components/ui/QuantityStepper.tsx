"use client";

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label,
}: QuantityStepperProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {label && (
        <span className="text-sm font-medium text-ink">{label}</span>
      )}
      <div className="inline-flex items-center rounded-full border border-neutral-200 bg-white">
        <button
          type="button"
          aria-label="Decrease quantity"
          className="btn-press h-10 w-10 rounded-full text-lg text-ink hover:bg-surface disabled:opacity-40"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <span className="min-w-10 text-center text-sm font-semibold tabular-nums">
          {value}
        </span>
        <button
          type="button"
          aria-label="Increase quantity"
          className="btn-press h-10 w-10 rounded-full text-lg text-ink hover:bg-surface"
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
