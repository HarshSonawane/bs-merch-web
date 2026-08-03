"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { filterProducts } from "@/lib/products";
import { formatINR } from "@/lib/format";

type SearchModalProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => filterProducts("all", query).slice(0, 8), [query]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-24 backdrop-blur-[2px]">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close search"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg animate-fade-up overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl">
        <div className="border-b border-neutral-100 px-4 py-3">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search merch…"
            className="w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
          />
        </div>
        <ul className="max-h-80 overflow-y-auto py-2">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-sm text-muted">No products found.</li>
          ) : (
            results.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/product/${p.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-surface"
                >
                  <span>
                    <span className="block text-sm font-medium text-ink">
                      {p.name}
                    </span>
                    <span className="block text-xs text-muted">{p.subtitle}</span>
                  </span>
                  <span className="text-sm font-semibold tabular-nums text-ink">
                    {formatINR(p.unitPrice)}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
