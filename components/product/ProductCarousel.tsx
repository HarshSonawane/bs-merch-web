"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductPreview } from "@/components/product/ProductPreview";
import { getProduct } from "@/lib/products";
import type { ProductId } from "@/lib/types";

type ProductCarouselProps = {
  productId: ProductId;
  colorId: string;
  logoSrc: string | null;
  label?: boolean;
  className?: string;
  /** Compact chrome for kit strip tiles */
  compact?: boolean;
};

/**
 * Slide 0 = branded SVG mockup; later slides = real product photos.
 */
export function ProductCarousel({
  productId,
  colorId,
  logoSrc,
  label = false,
  className = "",
  compact = false,
}: ProductCarouselProps) {
  const product = getProduct(productId);
  const slides = [
    { type: "mockup" as const },
    ...product.gallerySrcs.map((src) => ({ type: "photo" as const, src })),
  ];
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index] ?? slides[0];

  function prev(e?: React.MouseEvent) {
    e?.stopPropagation();
    e?.preventDefault();
    setIndex((i) => (i - 1 + total) % total);
  }

  function next(e?: React.MouseEvent) {
    e?.stopPropagation();
    e?.preventDefault();
    setIndex((i) => (i + 1) % total);
  }

  function goTo(i: number, e?: React.MouseEvent) {
    e?.stopPropagation();
    e?.preventDefault();
    setIndex(i);
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="relative aspect-[5/6] w-full">
        {current.type === "mockup" ? (
          <div className="absolute inset-0">
            <ProductPreview
              productId={productId}
              colorId={colorId}
              logoSrc={logoSrc}
              label={label}
              stage="auto"
              fill
            />
          </div>
        ) : (
          <Image
            src={current.src}
            alt={`${product.name} photo`}
            fill
            sizes="(max-width: 768px) 50vw, 280px"
            className="object-cover"
          />
        )}

        {current.type === "photo" && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            Real photo
          </span>
        )}
        {current.type === "mockup" && !label && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            Your logo
          </span>
        )}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={prev}
            className={[
              "btn-press absolute left-1.5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-black/5 hover:bg-white",
              compact ? "h-6 w-6 text-xs" : "h-8 w-8 text-sm",
            ].join(" ")}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={next}
            className={[
              "btn-press absolute right-1.5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-black/5 hover:bg-white",
              compact ? "h-6 w-6 text-xs" : "h-8 w-8 text-sm",
            ].join(" ")}
          >
            ›
          </button>

          <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
            {slides.map((slide, i) => (
              <button
                key={i}
                type="button"
                aria-label={
                  slide.type === "mockup"
                    ? "Show branded mockup"
                    : `Show photo ${i}`
                }
                onClick={(e) => goTo(i, e)}
                className={[
                  "rounded-full transition-all",
                  i === index
                    ? "h-1.5 w-4 bg-gold"
                    : "h-1.5 w-1.5 bg-white/70 ring-1 ring-black/20",
                ].join(" ")}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
