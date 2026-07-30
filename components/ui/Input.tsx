"use client";

import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export function Input({
  label,
  error,
  hint,
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  return (
    <label className="flex w-full flex-col gap-1.5">
      {label && (
        <span className="text-sm font-medium text-ink">{label}</span>
      )}
      <input
        id={inputId}
        className={[
          "w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink outline-none transition-shadow placeholder:text-muted",
          error
            ? "border-flame focus:ring-2 focus:ring-flame/30"
            : "border-neutral-200 focus:border-ink focus:ring-2 focus:ring-gold/40",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <span className="text-xs text-flame">{error}</span>
      ) : hint ? (
        <span className="text-xs text-muted">{hint}</span>
      ) : null}
    </label>
  );
}
