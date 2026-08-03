"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "flame" | "accent";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  fullWidth?: boolean;
  children: ReactNode;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-white hover:bg-ink/90 focus-visible:ring-gold disabled:bg-ink/40",
  secondary:
    "bg-surface text-ink hover:bg-neutral-200 focus-visible:ring-gold disabled:opacity-50",
  ghost:
    "bg-transparent text-ink hover:bg-surface focus-visible:ring-gold disabled:opacity-50",
  flame:
    "bg-gold text-ink hover:brightness-95 focus-visible:ring-flame disabled:opacity-50",
  accent:
    "bg-accent text-white hover:brightness-110 focus-visible:ring-accent disabled:opacity-50",
};

export function Button({
  variant = "primary",
  fullWidth,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        "btn-press inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed",
        variants[variant],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
