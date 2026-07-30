"use client";

import type { ProductColor } from "@/lib/types";

type ColorSwatchesProps = {
  colors: ProductColor[];
  value: string;
  onChange: (colorId: string) => void;
  size?: "sm" | "md";
};

export function ColorSwatches({
  colors,
  value,
  onChange,
  size = "md",
}: ColorSwatchesProps) {
  const dim = size === "sm" ? "h-6 w-6" : "h-7 w-7";

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="radiogroup"
      aria-label="Color"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      {colors.map((color) => {
        const selected = color.id === value;
        const light = color.hex.toLowerCase() === "#f4f4f5" || color.hex.toLowerCase() === "#fafafa";
        return (
          <button
            key={color.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={color.name}
            title={color.name}
            onClick={() => onChange(color.id)}
            className={[
              "btn-press rounded-full transition-transform",
              dim,
              selected ? "scale-110 ring-2 ring-ink ring-offset-2" : "ring-1 ring-black/10",
              light ? "border border-neutral-300" : "",
            ].join(" ")}
            style={{ backgroundColor: color.hex }}
          />
        );
      })}
    </div>
  );
}
