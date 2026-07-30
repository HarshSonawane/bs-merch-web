"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import {
  PRODUCT_LIST,
  WELCOME_KIT,
  defaultColorId,
  getProduct,
} from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";
import type { ProductId } from "@/lib/types";

const SHOWCASE_LOGO = "/logo.png";

export function LandingProductGrid() {
  const router = useRouter();
  const startOrder = useOrderStore((s) => s.startOrder);
  const authenticated = useOrderStore((s) => s.authenticated);
  const hasLogo = useOrderStore((s) => Boolean(s.logoSrc));
  const userLogo = useOrderStore((s) => s.logoSrc);
  const showcaseColors = useOrderStore((s) => s.showcaseColors);
  const setShowcaseColor = useOrderStore((s) => s.setShowcaseColor);
  const logoSrc = userLogo || SHOWCASE_LOGO;

  function colorFor(id: ProductId) {
    return showcaseColors[id] ?? defaultColorId(id);
  }

  function afterSelect() {
    if (!authenticated) {
      router.push("/login");
      return;
    }
    router.push(hasLogo ? "/catalog" : "/logo");
  }

  function orderProduct(productId: ProductId) {
    startOrder(productId);
    const colorId = colorFor(productId);
    queueMicrotask(() => {
      const line = useOrderStore
        .getState()
        .lineItems.find(
          (l) => l.productId === productId && l.source === "single"
        );
      if (line) useOrderStore.getState().setColor(line.id, colorId);
    });
    afterSelect();
  }

  function orderKit() {
    const { selectedKit, toggleKit, setProductColor } =
      useOrderStore.getState();
    if (!selectedKit) toggleKit();
    WELCOME_KIT.productIds.forEach((id) => {
      setProductColor(id, "kit", colorFor(id));
    });
    afterSelect();
  }

  return (
    <section
      id="products"
      className="relative mx-auto w-full max-w-5xl px-6 pb-28 pt-2"
      aria-labelledby="products-heading"
    >
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-flame">
          Catalog
        </p>
        <h2
          id="products-heading"
          className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Shop the lineup
        </h2>
        <p className="mt-1 max-w-lg text-sm text-muted sm:text-base">
          Each product starts as a branded mockup — swipe to see real photos.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <article className="col-span-2 overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white shadow-[0_24px_60px_-36px_rgba(0,0,0,0.4)] lg:col-span-4">
          <div className="relative bg-[#0F0F0F]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(255,184,28,0.18),transparent_45%),radial-gradient(ellipse_at_90%_100%,rgba(255,61,0,0.14),transparent_40%)]" />
            <div className="relative grid grid-cols-4 gap-2 p-3 sm:gap-3 sm:p-4">
              {WELCOME_KIT.productIds.map((id) => (
                <div
                  key={id}
                  className="overflow-hidden rounded-2xl ring-1 ring-white/10"
                >
                  <ProductCarousel
                    productId={id}
                    colorId={colorFor(id)}
                    logoSrc={logoSrc}
                    label
                    compact
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex rounded-full bg-gold/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
                  Best value
                </span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  {WELCOME_KIT.name}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {WELCOME_KIT.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                <div className="sm:text-right">
                  <p className="text-2xl font-semibold tabular-nums text-ink">
                    {formatINR(WELCOME_KIT.unitPrice)}
                  </p>
                  <p className="text-xs text-muted">starting set</p>
                </div>
                <Button variant="flame" onClick={orderKit}>
                  Order kit
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-neutral-100 pt-5 sm:grid-cols-4">
              {WELCOME_KIT.productIds.map((id) => {
                const product = getProduct(id);
                return (
                  <div key={id} className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-ink">{product.name}</p>
                    <ColorSwatches
                      colors={product.colors}
                      value={colorFor(id)}
                      onChange={(c) => setShowcaseColor(id, c)}
                      size="sm"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </article>

        {PRODUCT_LIST.map((product) => (
          <article
            key={product.id}
            className="flex flex-col overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white transition-shadow hover:shadow-[0_18px_40px_-32px_rgba(0,0,0,0.4)]"
          >
            <ProductCarousel
              productId={product.id}
              colorId={colorFor(product.id)}
              logoSrc={logoSrc}
            />
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div>
                <h3 className="font-semibold tracking-tight text-ink">
                  {product.name}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-xs text-muted">
                  {product.description}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">
                  {formatINR(product.unitPrice)}
                </p>
              </div>
              <div>
                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Prefer a color
                </p>
                <ColorSwatches
                  colors={product.colors}
                  value={colorFor(product.id)}
                  onChange={(c) => setShowcaseColor(product.id, c)}
                  size="sm"
                />
              </div>
              <Button
                variant="primary"
                className="mt-auto w-full"
                onClick={() => orderProduct(product.id)}
              >
                Order
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
