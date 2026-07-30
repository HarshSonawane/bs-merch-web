"use client";

import { ProductPreview } from "@/components/product/ProductPreview";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import { WELCOME_KIT, getProduct, defaultColorId } from "@/lib/products";
import { formatINR } from "@/lib/format";
import type { ProductId } from "@/lib/types";

type KitCardProps = {
  selected: boolean;
  logoSrc: string | null;
  colors: Partial<Record<ProductId, string>>;
  onToggle: () => void;
  onColorChange: (productId: ProductId, colorId: string) => void;
};

export function KitCard({
  selected,
  logoSrc,
  colors,
  onToggle,
  onColorChange,
}: KitCardProps) {
  return (
    <div
      className={[
        "relative col-span-2 overflow-hidden rounded-3xl border transition-all",
        selected
          ? "border-ink bg-white ring-2 ring-gold"
          : "border-neutral-200 bg-white hover:border-neutral-300",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        className="btn-press w-full text-left"
      >
        <div className="relative bg-[#0F0F0F]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,184,28,0.16),transparent_45%)]" />
          <div className="relative grid grid-cols-4 gap-1.5 p-2.5 sm:gap-2 sm:p-3">
            {WELCOME_KIT.productIds.map((id) => (
              <div
                key={id}
                className="overflow-hidden rounded-xl ring-1 ring-white/10"
              >
                <ProductPreview
                  productId={id}
                  colorId={colors[id] ?? defaultColorId(id)}
                  logoSrc={logoSrc}
                  label
                  stage="auto"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
          <div>
            <span className="inline-flex w-fit rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
              Best value
            </span>
            <span className="mt-2 block text-xl font-semibold tracking-tight text-ink">
              {WELCOME_KIT.name}
            </span>
            <span className="mt-1 block text-sm text-muted">
              {WELCOME_KIT.description}
            </span>
          </div>
          <span className="text-base font-semibold text-ink">
            {formatINR(WELCOME_KIT.unitPrice)}
            <span className="ml-2 text-xs font-normal text-muted">
              starting set
            </span>
          </span>
        </div>
      </button>

      <span
        className={[
          "pointer-events-none absolute right-4 top-4 z-20 flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold",
          selected
            ? "bg-ink text-white"
            : "bg-white/90 text-muted ring-1 ring-neutral-200",
        ].join(" ")}
      >
        {selected ? "✓" : ""}
      </span>

      {selected && (
        <div className="border-t border-neutral-100 px-4 py-4 sm:px-5">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-muted">
            Colors for each kit item
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {WELCOME_KIT.productIds.map((id) => {
              const product = getProduct(id);
              return (
                <div key={id} className="flex flex-col gap-2">
                  <span className="text-sm font-medium text-ink">
                    {product.name}
                  </span>
                  <ColorSwatches
                    colors={product.colors}
                    value={colors[id] ?? defaultColorId(id)}
                    onChange={(colorId) => onColorChange(id, colorId)}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
