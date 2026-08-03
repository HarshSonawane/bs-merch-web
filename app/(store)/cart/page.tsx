"use client";

import Link from "next/link";
import { CartSummary } from "@/components/store/CartSummary";
import { StoreProductCard } from "@/components/store/StoreProductCard";
import { ProductPreview } from "@/components/product/ProductPreview";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import {
  getProduct,
  getProductColor,
  lineTotal,
  PRODUCT_LIST,
  WELCOME_KIT,
} from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";

export default function CartPage() {
  const lineItems = useOrderStore((s) => s.lineItems);
  const selectedKit = useOrderStore((s) => s.selectedKit);
  const kitQty = useOrderStore((s) => s.kitQty);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const setQty = useOrderStore((s) => s.setQty);
  const setKitQty = useOrderStore((s) => s.setKitQty);
  const removeLine = useOrderStore((s) => s.removeLine);
  const toggleKit = useOrderStore((s) => s.toggleKit);

  const singles = lineItems.filter((l) => l.source === "single");
  const kitLines = lineItems.filter((l) => l.source === "kit");

  const kitTotal = selectedKit ? WELCOME_KIT.unitPrice * kitQty : 0;
  const singlesTotal = singles.reduce(
    (sum, l) => sum + lineTotal(l.productId, l.quantity),
    0
  );
  const subtotal = kitTotal + singlesTotal;
  const itemCount =
    singles.reduce((n, l) => n + l.quantity, 0) + (selectedKit ? kitQty : 0);

  const crossSell = PRODUCT_LIST.filter(
    (p) => !singles.some((l) => l.productId === p.id)
  ).slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">Your Cart</h1>
      <p className="mt-1 text-sm text-muted">
        {itemCount} item{itemCount === 1 ? "" : "s"} in your cart.
      </p>

      {itemCount === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted">Your cart is empty.</p>
          <Link
            href="/catalogue"
            className="mt-4 inline-flex rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white"
          >
            Browse catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-4">
            {selectedKit && kitLines.length > 0 && (
              <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 p-4 sm:flex-row sm:items-center">
                <div className="grid h-24 w-24 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-xl bg-surface p-0.5">
                  {kitLines.slice(0, 4).map((line) => (
                    <ProductPreview
                      key={line.id}
                      productId={line.productId}
                      colorId={line.colorId}
                      logoSrc={logoSrc}
                      fill
                      className="rounded-sm"
                    />
                  ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-ink">{WELCOME_KIT.name}</p>
                  <p className="text-xs text-muted">{WELCOME_KIT.description}</p>
                  <div className="mt-3">
                    <QuantityStepper value={kitQty} onChange={setKitQty} />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <p className="font-semibold tabular-nums text-ink">
                    {formatINR(kitTotal)}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleKit()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-flame"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            {singles.map((line) => {
              const product = getProduct(line.productId);
              const color = getProductColor(line.productId, line.colorId);
              const presetLabel = product.placementPresets.find(
                (p) => p.id === line.placementPresetId
              )?.label;
              return (
                <div
                  key={line.id}
                  className="flex flex-col gap-4 rounded-2xl border border-neutral-200 p-4 sm:flex-row sm:items-center"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl">
                    <ProductPreview
                      productId={line.productId}
                      colorId={line.colorId}
                      logoSrc={logoSrc}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{product.name}</p>
                    <p className="text-xs text-muted">
                      {color.name}
                      {line.size ? ` / ${line.size}` : ""}
                    </p>
                    {presetLabel && (
                      <p className="mt-1 text-xs font-medium text-accent">
                        Customization: {presetLabel}
                      </p>
                    )}
                    <div className="mt-3">
                      <QuantityStepper
                        value={line.quantity}
                        onChange={(q) => setQty(line.id, q)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <p className="font-semibold tabular-nums text-ink">
                      {formatINR(lineTotal(line.productId, line.quantity))}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-flame"
                    >
                      <TrashIcon />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <CartSummary subtotal={subtotal} />
        </div>
      )}

      {crossSell.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            You might also like
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {crossSell.map((product) => (
              <StoreProductCard
                key={product.id}
                product={product}
                logoSrc={logoSrc}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M9 7V5h6v2M8 7l1 12h6l1-12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
