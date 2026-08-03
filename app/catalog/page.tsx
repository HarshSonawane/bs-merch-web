"use client";

import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { ProductCard } from "@/components/catalog/ProductCard";
import { KitCard } from "@/components/catalog/KitCard";
import { Button } from "@/components/ui/Button";
import {
  KIT_PRODUCT_IDS,
  defaultColorId,
  getProduct,
} from "@/lib/products";
import { useOrderStore } from "@/store/order-store";
import type { ProductId } from "@/lib/types";

const FUNNEL_PRODUCTS = KIT_PRODUCT_IDS.map(getProduct);

export default function CatalogPage() {
  const router = useRouter();
  const lineItems = useOrderStore((s) => s.lineItems);
  const selectedKit = useOrderStore((s) => s.selectedKit);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const toggleProduct = useOrderStore((s) => s.toggleProduct);
  const toggleKit = useOrderStore((s) => s.toggleKit);
  const setColor = useOrderStore((s) => s.setColor);
  const setProductColor = useOrderStore((s) => s.setProductColor);

  const selectedSingles = new Set(
    lineItems.filter((l) => l.source === "single").map((l) => l.productId)
  );

  const singleColors = Object.fromEntries(
    lineItems
      .filter((l) => l.source === "single")
      .map((l) => [l.productId, l.colorId])
  ) as Partial<Record<ProductId, string>>;

  const kitColors = Object.fromEntries(
    lineItems
      .filter((l) => l.source === "kit")
      .map((l) => [l.productId, l.colorId])
  ) as Partial<Record<ProductId, string>>;

  return (
    <FunnelShell
      step="catalog"
      title="Choose your items"
      subtitle="Your logo is previewed on each product. Pick colors, then continue to fine-tune placement."
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/logo")}>
            Back
          </Button>
          <Button
            variant="flame"
            disabled={lineItems.length === 0}
            onClick={() => router.push("/design")}
            className="sm:min-w-40"
          >
            Continue
          </Button>
        </>
      }
    >
      {logoSrc && (
        <div className="mb-5 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-surface/50 px-3 py-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Your logo"
            className="h-9 w-9 rounded-lg bg-white object-contain p-1"
          />
          <p className="text-xs text-muted sm:text-sm">
            Branding preview uses your saved logo — adjust exact placement on the
            next step.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <KitCard
          selected={selectedKit}
          logoSrc={logoSrc}
          colors={kitColors}
          onToggle={toggleKit}
          onColorChange={(productId, colorId) =>
            setProductColor(productId, "kit", colorId)
          }
        />
        {FUNNEL_PRODUCTS.map((p) => {
          const line = lineItems.find(
            (l) => l.productId === p.id && l.source === "single"
          );
          return (
            <ProductCard
              key={p.id}
              productId={p.id}
              selected={selectedSingles.has(p.id)}
              colorId={singleColors[p.id] ?? defaultColorId(p.id)}
              logoSrc={logoSrc}
              onToggle={() => toggleProduct(p.id)}
              onColorChange={(colorId) => {
                if (line) setColor(line.id, colorId);
                else setProductColor(p.id, "single", colorId);
              }}
            />
          );
        })}
      </div>
    </FunnelShell>
  );
}
