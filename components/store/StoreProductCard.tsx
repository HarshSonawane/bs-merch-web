"use client";

import Link from "next/link";
import { ProductPreview } from "@/components/product/ProductPreview";
import { defaultColorId } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";
import type { Product } from "@/lib/types";

type StoreProductCardProps = {
  product: Product;
  logoSrc?: string | null;
};

export function StoreProductCard({ product, logoSrc }: StoreProductCardProps) {
  const addToCart = useOrderStore((s) => s.addToCart);
  const colorId = defaultColorId(product.id);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      colorId,
      quantity: 1,
      placementPresetId: product.placementPresets[0]?.id,
      placement: product.placementPresets[0]?.placement,
    });
  }

  return (
    <article className="group animate-fade-up flex flex-col">
      <Link
        href={`/product/${product.id}`}
        className="relative block overflow-hidden rounded-xl bg-surface"
      >
        {product.customizable && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            Customizable
          </span>
        )}
        <ProductPreview
          productId={product.id}
          colorId={colorId}
          logoSrc={logoSrc ?? null}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <Link href={`/product/${product.id}`} className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold tracking-tight text-ink">
            {product.name}
          </h3>
          <p className="mt-0.5 truncate text-xs text-muted">{product.subtitle}</p>
          <p className="mt-1.5 text-sm font-semibold tabular-nums text-ink">
            {formatINR(product.unitPrice)}
          </p>
        </Link>
        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          onClick={quickAdd}
          className="btn-press mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-medium leading-none text-white shadow-sm transition hover:brightness-110"
        >
          +
        </button>
      </div>
    </article>
  );
}
