"use client";

import { getProduct, getProductColor } from "@/lib/products";
import type { LineItem } from "@/lib/types";

type ItemSwitcherProps = {
  items: LineItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
};

export function ItemSwitcher({ items, activeId, onSelect }: ItemSwitcherProps) {
  if (items.length <= 1) return null;

  return (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {items.map((item) => {
        const product = getProduct(item.productId);
        const color = getProductColor(item.productId, item.colorId);
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={[
              "btn-press inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-ink text-white"
                : "bg-surface text-ink hover:bg-neutral-200",
            ].join(" ")}
          >
            <span
              className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
              style={{ backgroundColor: color.hex }}
            />
            {product.name}
            {item.source === "kit" && (
              <span className="text-[10px] opacity-70">kit</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
