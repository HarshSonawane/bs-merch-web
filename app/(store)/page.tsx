"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/Logo";
import { StoreProductCard } from "@/components/store/StoreProductCard";
import { ProductPreview } from "@/components/product/ProductPreview";
import { defaultColorId, PRODUCT_LIST } from "@/lib/products";
import { useOrderStore } from "@/store/order-store";

const HERO_ITEMS = [
  { id: "hoodie" as const },
  { id: "mug" as const },
  { id: "bottle" as const },
  { id: "tote" as const },
];

export default function HomePage() {
  const [ready, setReady] = useState(false);
  const userLogo = useOrderStore((s) => s.logoSrc);
  const logoSrc = userLogo || "/logo.png";
  const showcaseColors = useOrderStore((s) => s.showcaseColors);

  useEffect(() => {
    setReady(true);
  }, []);

  const featured = PRODUCT_LIST.slice(0, 8);

  return (
    <>
      <div className="warm-wash relative overflow-hidden">
        <main className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-20 lg:pt-14">
          <div className="text-center lg:text-left">
            <div className="animate-fade-up inline-flex lg:block">
              <BrandLogo
                size="hero"
                variant="shelter"
                href={null}
                className="justify-center lg:justify-start"
              />
            </div>
            <p
              className="animate-fade-up mx-auto mt-7 max-w-md text-base text-muted sm:text-lg lg:mx-0"
              style={{ animationDelay: "80ms" }}
            >
              Custom branded merchandise your team will actually use — browse
              the catalogue, place your logo, checkout in minutes.
            </p>
            <div
              className="animate-fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
              style={{ animationDelay: "140ms" }}
            >
              <Link
                href="/catalogue"
                className="btn-press inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Shop catalogue
              </Link>
              <Link
                href="/quote"
                className="btn-press inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/70"
              >
                Get a quote
              </Link>
            </div>
            {ready && (
              <p
                className="animate-fade-up mt-4 text-xs text-muted"
                style={{ animationDelay: "200ms" }}
              >
                Free to browse — sign in only when you checkout.
              </p>
            )}
          </div>

          <div
            className="animate-fade-up relative mx-auto w-full max-w-md lg:max-w-none"
            style={{ animationDelay: "120ms" }}
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-gold/15 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3">
              {HERO_ITEMS.map((item, i) => (
                <div
                  key={item.id}
                  className={[
                    "overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.45)] backdrop-blur-sm",
                    i % 2 === 1 ? "translate-y-4 sm:translate-y-6" : "",
                  ].join(" ")}
                >
                  <ProductPreview
                    productId={item.id}
                    colorId={
                      showcaseColors[item.id] ?? defaultColorId(item.id)
                    }
                    logoSrc={logoSrc}
                  />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <section
        id="products"
        className="mx-auto w-full max-w-6xl px-4 pb-24 pt-4 sm:px-6"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
              Featured
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Shop the lineup
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="text-sm font-semibold text-accent hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((product) => (
            <StoreProductCard
              key={product.id}
              product={product}
              logoSrc={userLogo}
            />
          ))}
        </div>
      </section>
    </>
  );
}
