"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { LogoUploadPanel } from "@/components/store/LogoUploadPanel";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import {
  categoryLabel,
  defaultColorId,
  defaultSize,
  getProduct,
  PRODUCT_LIST,
} from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";
import type { ProductId } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id || "") as ProductId;
  const valid = PRODUCT_LIST.some((p) => p.id === id);

  const product = valid ? getProduct(id) : null;
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const addToCart = useOrderStore((s) => s.addToCart);
  const toggleWishlist = useOrderStore((s) => s.toggleWishlist);
  const wishlistIds = useOrderStore((s) => s.wishlistIds);

  const [colorId, setColorId] = useState(() =>
    valid ? defaultColorId(id) : ""
  );
  const [size, setSize] = useState(() => (valid ? defaultSize(id) : ""));
  const [qty, setQty] = useState(1);
  const [presetId, setPresetId] = useState(() =>
    valid ? getProduct(id).placementPresets[0]?.id ?? "" : ""
  );
  const [added, setAdded] = useState(false);

  const preset = useMemo(
    () => product?.placementPresets.find((p) => p.id === presetId),
    [product, presetId]
  );

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="text-muted">Product not found.</p>
        <Link href="/catalogue" className="mt-4 inline-block text-accent underline">
          Back to catalogue
        </Link>
      </main>
    );
  }

  const wished = wishlistIds.includes(product.id);

  function handleAdd() {
    addToCart({
      productId: product!.id,
      colorId,
      size,
      quantity: qty,
      placementPresetId: preset?.id,
      placement: preset?.placement,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6">
      <nav className="text-xs text-muted">
        <Link href="/catalogue" className="hover:text-ink">
          Catalog
        </Link>
        <span className="mx-1.5">›</span>
        <Link
          href={`/catalogue`}
          className="hover:text-ink"
          onClick={(e) => {
            e.preventDefault();
            router.push(`/catalogue`);
          }}
        >
          {categoryLabel(product.category)}
        </Link>
        <span className="mx-1.5">›</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-2xl bg-surface">
          <ProductCarousel
            productId={product.id}
            colorId={colorId}
            logoSrc={logoSrc}
          />
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {product.description}
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold tabular-nums text-accent">
                {formatINR(product.unitPrice)}
              </span>
              {product.compareAtPrice && (
                <span className="text-base tabular-nums text-muted line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          {product.customizable && (
            <>
              <LogoUploadPanel />

              <div>
                <h3 className="text-sm font-semibold text-ink">Logo Placement</h3>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {product.placementPresets.map((p) => {
                    const active = p.id === presetId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPresetId(p.id)}
                        className={[
                          "btn-press rounded-xl border px-3 py-3 text-left text-xs font-medium transition-colors",
                          active
                            ? "border-accent bg-accent/5 text-ink ring-1 ring-accent"
                            : "border-neutral-200 bg-white text-muted hover:border-neutral-300",
                        ].join(" ")}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <div>
            <h3 className="mb-2 text-sm font-semibold text-ink">Color</h3>
            <ColorSwatches
              colors={product.colors}
              value={colorId}
              onChange={setColorId}
              size="md"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-muted">
              Size:
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:ring-2 focus:ring-accent/40"
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <QuantityStepper value={qty} onChange={setQty} label="Qty" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="accent"
              fullWidth
              className="rounded-xl"
              onClick={handleAdd}
            >
              {added ? "Added to cart" : "Add to Cart"}
            </Button>
            <Button
              variant="secondary"
              className="rounded-xl sm:w-auto"
              onClick={() => toggleWishlist(product.id)}
            >
              {wished ? "Saved" : "Wishlist"}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
