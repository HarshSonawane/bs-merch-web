"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/Logo";
import { LandingProductGrid } from "@/components/landing/LandingProductGrid";
import { ProductPreview } from "@/components/product/ProductPreview";
import { defaultColorId } from "@/lib/products";
import { useOrderStore } from "@/store/order-store";

const HERO_ITEMS = [
  { id: "tshirt" as const },
  { id: "mug" as const },
  { id: "bottle" as const },
  { id: "keychain" as const },
];

export default function HomePage() {
  const [ready, setReady] = useState(false);
  const hasLogo = useOrderStore((s) => Boolean(s.logoSrc));
  const authenticated = useOrderStore((s) => s.authenticated);
  const logoSrc = useOrderStore((s) => s.logoSrc) || "/logo.png";
  const showcaseColors = useOrderStore((s) => s.showcaseColors);

  useEffect(() => {
    setReady(true);
  }, []);

  const primaryHref =
    ready && authenticated ? (hasLogo ? "/catalog" : "/logo") : "/login";

  const primaryLabel =
    ready && authenticated
      ? hasLogo
        ? "Continue ordering"
        : "Add your logo"
      : "Start your kit";

  return (
    <div className="min-h-dvh bg-white">
      <div className="warm-wash relative overflow-hidden">
        <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <BrandLogo size="sm" href={null} />
          <a
            href="#products"
            className="text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            Products
          </a>
        </header>

        <main className="relative z-10 mx-auto grid w-full max-w-5xl gap-12 px-6 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-20 lg:pt-10">
          <div className="text-center lg:text-left">
            <div className="animate-fade-up inline-flex lg:block">
              <BrandLogo
                size="hero"
                href={null}
                className="justify-center lg:justify-start"
              />
            </div>
            <p
              className="animate-fade-up mx-auto mt-7 max-w-md text-base text-muted sm:text-lg lg:mx-0"
              style={{ animationDelay: "80ms" }}
            >
              Custom merch kits your team will actually want to wear — pick
              colors, place your logo, order in minutes.
            </p>
            <div
              className="animate-fade-up mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
              style={{ animationDelay: "140ms" }}
            >
              <Link
                href={primaryHref}
                className="btn-press inline-flex items-center justify-center rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                {primaryLabel}
              </Link>
              <a
                href="#products"
                className="btn-press inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/70"
              >
                Browse products
              </a>
            </div>
            {ready && hasLogo && (
              <p
                className="animate-fade-up mt-4 text-xs text-muted"
                style={{ animationDelay: "200ms" }}
              >
                Your logo is saved for this session
                {authenticated ? " — pick items anytime." : "."}
              </p>
            )}
          </div>

          <div
            className="animate-fade-up relative mx-auto w-full max-w-md lg:max-w-none"
            style={{ animationDelay: "120ms" }}
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-gold/25 via-transparent to-flame/15 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3">
              {HERO_ITEMS.map((item, i) => (
                <div
                  key={item.id}
                  className={[
                    "overflow-hidden rounded-3xl border border-white/70 bg-white/80 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.45)] backdrop-blur-sm",
                    i % 2 === 1 ? "translate-y-4 sm:translate-y-6" : "",
                  ].join(" ")}
                >
                  <ProductPreview
                    productId={item.id}
                    colorId={showcaseColors[item.id] ?? defaultColorId(item.id)}
                    logoSrc={logoSrc}
                  />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <LandingProductGrid />
    </div>
  );
}
