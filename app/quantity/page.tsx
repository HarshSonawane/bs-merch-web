"use client";

import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ProductPreview } from "@/components/product/ProductPreview";
import { getProduct, getProductColor, WELCOME_KIT } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";

export default function QuantityPage() {
  const router = useRouter();
  const lineItems = useOrderStore((s) => s.lineItems);
  const selectedKit = useOrderStore((s) => s.selectedKit);
  const kitQty = useOrderStore((s) => s.kitQty);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const setQty = useOrderStore((s) => s.setQty);
  const setKitQty = useOrderStore((s) => s.setKitQty);

  const kitLines = lineItems.filter((l) => l.source === "kit");
  const singles = lineItems.filter((l) => l.source === "single");

  return (
    <FunnelShell
      step="quantity"
      title="Select quantities"
      subtitle="Welcome Kit uses one kit quantity. Single items are priced and counted separately."
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/design")}>
            Back
          </Button>
          <Button
            variant="flame"
            onClick={() => router.push("/address")}
            className="sm:min-w-40"
          >
            Continue
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        {selectedKit && kitLines.length > 0 && (
          <section className="rounded-3xl border border-neutral-200 p-4 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Welcome Kit
                </p>
                <p className="mt-1 font-semibold text-ink">{WELCOME_KIT.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {kitLines.map((l) => getProduct(l.productId).name).join(" · ")}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">
                  {formatINR(WELCOME_KIT.unitPrice)}
                  <span className="ml-1.5 text-xs font-normal text-muted">
                    per kit
                  </span>
                </p>
              </div>
              <QuantityStepper value={kitQty} onChange={setKitQty} />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 border-t border-neutral-100 pt-4">
              {kitLines.map((line) => (
                <div
                  key={line.id}
                  className="overflow-hidden rounded-xl bg-surface"
                >
                  <ProductPreview
                    productId={line.productId}
                    colorId={line.colorId}
                    logoSrc={logoSrc}
                    compact
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {singles.length > 0 && (
          <section>
            {selectedKit && (
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Single items
              </h2>
            )}
            <div className="flex flex-col gap-3">
              {singles.map((line) => {
                const product = getProduct(line.productId);
                const color = getProductColor(line.productId, line.colorId);
                return (
                  <div
                    key={line.id}
                    className="flex flex-col gap-4 rounded-3xl border border-neutral-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl">
                        <ProductPreview
                          productId={line.productId}
                          colorId={line.colorId}
                          logoSrc={logoSrc}
                          compact
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-ink">{product.name}</p>
                        <p className="text-sm text-muted">
                          {color.name} · {formatINR(product.unitPrice)} each
                        </p>
                      </div>
                    </div>
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(q) => setQty(line.id, q)}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </FunnelShell>
  );
}
