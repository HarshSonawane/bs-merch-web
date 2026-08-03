"use client";

import { useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/Logo";
import { SearchModal } from "@/components/store/SearchModal";
import { useOrderStore } from "@/store/order-store";

function IconSearch({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function IconHeart({ className = "", filled }: { className?: string; filled?: boolean }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      aria-hidden
    >
      <path
        d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCart({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h2l1.2 10.2A2 2 0 0 0 9.18 18h7.64a2 2 0 0 0 1.98-1.8L20 8H7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="21" r="1.2" fill="currentColor" />
      <circle cx="17" cy="21" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const lineItems = useOrderStore((s) => s.lineItems);
  const selectedKit = useOrderStore((s) => s.selectedKit);
  const kitQty = useOrderStore((s) => s.kitQty);
  const wishlistIds = useOrderStore((s) => s.wishlistIds);

  const badgeCount =
    lineItems
      .filter((l) => l.source === "single")
      .reduce((n, l) => n + l.quantity, 0) + (selectedKit ? kitQty : 0);

  return (
    <>
      <header className="relative z-30 border-b border-neutral-100 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="w-20 sm:w-28" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <BrandLogo size="sm" variant="shelter" href="/" />
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="btn-press rounded-full p-2.5 text-ink transition-colors hover:bg-surface"
            >
              <IconSearch />
            </button>
            <Link
              href="/catalogue?wishlist=1"
              aria-label="Wishlist"
              className="btn-press relative rounded-full p-2.5 text-ink transition-colors hover:bg-surface"
            >
              <IconHeart filled={wishlistIds.length > 0} />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                  {wishlistIds.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label={`Cart, ${badgeCount} items`}
              className="btn-press relative rounded-full p-2.5 text-ink transition-colors hover:bg-surface"
            >
              <IconCart />
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {badgeCount}
              </span>
            </Link>
          </div>
        </div>
      </header>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
