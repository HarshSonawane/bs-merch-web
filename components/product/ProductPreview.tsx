"use client";

import { getProduct, getProductColor } from "@/lib/products";
import { MockupSvg } from "@/components/product/MockupSvg";
import type { ProductId } from "@/lib/types";

type ProductPreviewProps = {
  productId: ProductId;
  colorId: string;
  logoSrc: string | null;
  className?: string;
  compact?: boolean;
  fill?: boolean;
  label?: boolean;
  stage?: "auto" | "light" | "dark";
};

/**
 * Colored SVG mockup with logo fitted inside the print zone.
 */
export function ProductPreview({
  productId,
  colorId,
  logoSrc,
  className = "",
  compact = false,
  fill = false,
  label = false,
  stage = "auto",
}: ProductPreviewProps) {
  const product = getProduct(productId);
  const color = getProductColor(productId, colorId);
  const zone = product.safeZone;
  const fit = zone.logoFit ?? 0.55;
  const isLight = luminance(color.hex) > 0.72;
  const darkStage = stage === "dark" || (stage === "auto" && isLight);

  return (
    <div
      className={[
        "relative overflow-hidden transition-colors duration-300",
        fill
          ? "h-full min-h-0 w-full"
          : compact
            ? "aspect-[4/5]"
            : "aspect-[5/6]",
        className,
      ].join(" ")}
      style={{
        background: darkStage
          ? "linear-gradient(160deg, #2A2A2A 0%, #141414 55%, #0C0C0C 100%)"
          : "linear-gradient(160deg, #F7F7F7 0%, #E8E8E8 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-4 bottom-2 top-[42%] rounded-full blur-2xl"
        style={{
          background: color.hex,
          opacity: darkStage ? 0.22 : 0.28,
        }}
      />

      <div className="absolute inset-0 p-3 sm:p-4">
        <MockupSvg productId={productId} color={color.hex} />
      </div>

      {logoSrc && (
        <div
          className="pointer-events-none absolute z-10 flex items-center justify-center"
          style={{
            left: `${zone.left * 100}%`,
            top: `${zone.top * 100}%`,
            width: `${zone.width * 100}%`,
            height: `${zone.height * 100}%`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt=""
            className={[
              "object-contain",
              isLight
                ? "drop-shadow-[0_1px_4px_rgba(0,0,0,0.2)]"
                : "brightness-110 contrast-105 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]",
            ].join(" ")}
            style={{
              maxWidth: `${fit * 100}%`,
              maxHeight: `${fit * 100}%`,
              width: "auto",
              height: "auto",
            }}
          />
        </div>
      )}

      {label && (
        <span
          className={[
            "absolute bottom-2 left-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide backdrop-blur-md",
            darkStage ? "bg-white/15 text-white" : "bg-ink/80 text-white",
          ].join(" ")}
        >
          {product.name}
        </span>
      )}
    </div>
  );
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
