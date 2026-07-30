"use client";

import { ProductPreview } from "@/components/product/ProductPreview";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import { getProduct, defaultColorId } from "@/lib/products";
import { formatINR } from "@/lib/format";
import type { ProductId } from "@/lib/types";

type ProductCardProps = {
  productId: ProductId;
  selected: boolean;
  colorId: string;
  logoSrc: string | null;
  onToggle: () => void;
  onColorChange: (colorId: string) => void;
};

export function ProductCard({
  productId,
  selected,
  colorId,
  logoSrc,
  onToggle,
  onColorChange,
}: ProductCardProps) {
  const product = getProduct(productId);
  const activeColor = colorId || defaultColorId(productId);

  return (
    <div
      className={[
        "flex flex-col overflow-hidden rounded-3xl border text-left transition-all",
        selected
          ? "border-ink bg-white ring-2 ring-gold"
          : "border-neutral-200 bg-white hover:border-neutral-300",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        className="btn-press relative block w-full text-left"
      >
        <ProductPreview
          productId={productId}
          colorId={activeColor}
          logoSrc={logoSrc}
        />
        <span
          className={[
            "absolute right-3 top-3 z-20 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
            selected
              ? "bg-ink text-white"
              : "bg-white/90 text-muted ring-1 ring-neutral-200",
          ].join(" ")}
        >
          {selected ? "✓" : ""}
        </span>
      </button>

      <div className="flex flex-col gap-2.5 p-4">
        <button type="button" onClick={onToggle} className="text-left">
          <span className="font-semibold tracking-tight text-ink">
            {product.name}
          </span>
          <span className="mt-0.5 block text-xs text-muted line-clamp-2">
            {product.description}
          </span>
          <span className="mt-1 block text-sm font-medium text-ink">
            {formatINR(product.unitPrice)}
          </span>
        </button>

        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
            Color
          </p>
          <ColorSwatches
            colors={product.colors}
            value={activeColor}
            onChange={(id) => {
              if (!selected) onToggle();
              onColorChange(id);
            }}
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
