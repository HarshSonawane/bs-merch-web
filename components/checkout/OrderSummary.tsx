"use client";

import { ProductPreview } from "@/components/product/ProductPreview";
import {
  getProduct,
  getProductColor,
  lineTotal,
  WELCOME_KIT,
} from "@/lib/products";
import { formatINR } from "@/lib/format";
import type { LineItem } from "@/lib/types";

type OrderSummaryProps = {
  lineItems: LineItem[];
  selectedKit: boolean;
  kitQty: number;
  logoSrc?: string | null;
};

export function OrderSummary({
  lineItems,
  selectedKit,
  kitQty,
  logoSrc,
}: OrderSummaryProps) {
  const kitLines = lineItems.filter((l) => l.source === "kit");
  const singles = lineItems.filter((l) => l.source === "single");

  const kitTotal = selectedKit ? WELCOME_KIT.unitPrice * kitQty : 0;
  const singlesTotal = singles.reduce(
    (sum, l) => sum + lineTotal(l.productId, l.quantity),
    0
  );
  const total = kitTotal + singlesTotal;

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-neutral-200 bg-white p-5">
      {logoSrc && (
        <div className="flex items-center gap-3 border-b border-neutral-100 pb-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Your logo"
              className="h-full w-full object-contain p-1"
            />
          </div>
          <div>
            <p className="text-sm font-medium text-ink">Your branding</p>
            <p className="text-xs text-muted">Applied to all selected items</p>
          </div>
        </div>
      )}

      {selectedKit && kitLines.length > 0 && (
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-3">
            <div className="grid h-14 w-14 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-lg bg-surface p-0.5">
              {kitLines.slice(0, 4).map((line) => (
                <ProductPreview
                  key={line.id}
                  productId={line.productId}
                  colorId={line.colorId}
                  logoSrc={logoSrc ?? null}
                  fill
                  className="rounded-sm"
                />
              ))}
            </div>
            <div>
              <p className="font-medium text-ink">{WELCOME_KIT.name}</p>
              <p className="text-xs text-muted">
                {kitLines.map((l) => getProduct(l.productId).name).join(" · ")}
              </p>
              <p className="mt-1 text-xs text-muted">
                {kitQty} kit{kitQty === 1 ? "" : "s"} ·{" "}
                {formatINR(WELCOME_KIT.unitPrice)} each
              </p>
            </div>
          </div>
          <p className="font-semibold tabular-nums text-ink">
            {formatINR(kitTotal)}
          </p>
        </div>
      )}

      {singles.map((line) => {
        const product = getProduct(line.productId);
        const color = getProductColor(line.productId, line.colorId);
        return (
          <div
            key={line.id}
            className="flex items-start justify-between gap-3"
          >
            <div className="flex gap-3">
              <div className="h-14 w-11 shrink-0 overflow-hidden rounded-lg">
                <ProductPreview
                  productId={line.productId}
                  colorId={line.colorId}
                  logoSrc={logoSrc ?? null}
                  compact
                />
              </div>
              <div>
                <p className="font-medium text-ink">{product.name}</p>
                <p className="text-xs text-muted">
                  {color.name} · Qty {line.quantity}
                </p>
              </div>
            </div>
            <p className="font-semibold tabular-nums text-ink">
              {formatINR(lineTotal(line.productId, line.quantity))}
            </p>
          </div>
        );
      })}

      <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
        <span className="text-sm font-medium text-muted">Total</span>
        <span className="text-xl font-semibold tabular-nums text-ink">
          {formatINR(total)}
        </span>
      </div>
    </div>
  );
}
