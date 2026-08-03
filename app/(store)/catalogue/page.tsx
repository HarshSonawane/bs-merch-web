"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { StoreProductCard } from "@/components/store/StoreProductCard";
import { Button } from "@/components/ui/Button";
import { CATEGORY_FILTERS } from "@/lib/types";
import { filterProducts, getProduct } from "@/lib/products";
import { useOrderStore } from "@/store/order-store";
import type { ProductCategory } from "@/lib/types";

const PAGE_SIZE = 8;

function CatalogueContent() {
  const searchParams = useSearchParams();
  const wishlistOnly = searchParams.get("wishlist") === "1";
  const wishlistIds = useOrderStore((s) => s.wishlistIds);
  const logoSrc = useOrderStore((s) => s.logoSrc);

  const [category, setCategory] = useState<"all" | ProductCategory>("all");
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc">(
    "popular"
  );
  const [visible, setVisible] = useState(PAGE_SIZE);

  const products = useMemo(() => {
    let list = filterProducts(category);
    if (wishlistOnly) {
      list = wishlistIds.map((id) => getProduct(id)).filter(Boolean);
      if (category !== "all") {
        list = list.filter((p) => p.category === category);
      }
    }
    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.unitPrice - b.unitPrice);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.unitPrice - a.unitPrice);
    }
    return list;
  }, [category, sort, wishlistOnly, wishlistIds]);

  const shown = products.slice(0, visible);
  const canLoadMore = visible < products.length;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {wishlistOnly ? "Wishlist" : "Catalogue"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} product{products.length === 1 ? "" : "s"}
            {wishlistOnly ? " saved" : ""}
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-muted">
          Sort:
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value as typeof sort);
              setVisible(PAGE_SIZE);
            }}
            className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:ring-2 focus:ring-accent/40"
          >
            <option value="popular">Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {CATEGORY_FILTERS.map((f) => {
          const active = category === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setCategory(f.id);
                setVisible(PAGE_SIZE);
              }}
              className={[
                "btn-press shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-accent text-white"
                  : "bg-surface text-ink hover:bg-neutral-200",
              ].join(" ")}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">
          {wishlistOnly
            ? "Your wishlist is empty. Heart products from the catalogue."
            : "No products in this category yet."}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {shown.map((product) => (
            <StoreProductCard
              key={product.id}
              product={product}
              logoSrc={logoSrc}
            />
          ))}
        </div>
      )}

      {canLoadMore && (
        <div className="mt-12 flex justify-center">
          <Button
            variant="accent"
            className="rounded-xl px-10"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
          >
            Load More Products
          </Button>
        </div>
      )}
    </main>
  );
}

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center">
          <div className="h-8 w-8 animate-pulse rounded-full bg-accent/50" />
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}
