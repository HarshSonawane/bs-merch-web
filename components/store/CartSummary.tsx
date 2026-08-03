"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";

type CartSummaryProps = {
  subtotal: number;
};

const SHIPPING_FLAT = 99;
const TAX_RATE = 0.05;

export function CartSummary({ subtotal }: CartSummaryProps) {
  const router = useRouter();
  const authenticated = useOrderStore((s) => s.authenticated);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const promoCode = useOrderStore((s) => s.promoCode);
  const promoDiscountPct = useOrderStore((s) => s.promoDiscountPct);
  const applyPromo = useOrderStore((s) => s.applyPromo);
  const clearPromo = useOrderStore((s) => s.clearPromo);

  const [code, setCode] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState("");

  const discount = Math.round((subtotal * promoDiscountPct) / 100);
  const taxable = Math.max(0, subtotal - discount);
  const shipping = subtotal > 0 ? SHIPPING_FLAT : 0;
  const tax = Math.round(taxable * TAX_RATE);
  const total = taxable + shipping + tax;

  function onApply() {
    const ok = applyPromo(code);
    setPromoMsg(ok ? "Promo applied: 10% off" : "Invalid code. Try MERCH10.");
  }

  function checkout() {
    if (!authenticated) {
      router.push("/login");
      return;
    }
    if (!logoSrc) {
      router.push("/logo");
      return;
    }
    router.push("/design");
  }

  return (
    <aside className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-ink">Order summary</h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Commercial items</dt>
          <dd className="font-medium tabular-nums text-ink">
            {formatINR(subtotal)}
          </dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Promo ({promoCode})</dt>
            <dd className="font-medium tabular-nums text-accent">
              −{formatINR(discount)}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Estimated shipping</dt>
          <dd className="font-medium tabular-nums text-ink">
            {formatINR(shipping)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Estimated tax</dt>
          <dd className="font-medium tabular-nums text-ink">{formatINR(tax)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-neutral-100 pt-4">
          <dt className="text-base font-semibold text-ink">Total</dt>
          <dd className="text-xl font-semibold tabular-nums text-ink">
            {formatINR(total)}
          </dd>
        </div>
      </dl>

      <div className="mt-5 flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Promo code"
          className="min-w-0 flex-1 rounded-lg border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-accent/40"
        />
        <Button
          variant="secondary"
          className="rounded-lg px-4"
          onClick={onApply}
        >
          Apply
        </Button>
      </div>
      {promoMsg && (
        <p className="mt-2 text-xs text-muted">
          {promoMsg}{" "}
          {promoDiscountPct > 0 && (
            <button
              type="button"
              className="font-semibold text-accent"
              onClick={() => {
                clearPromo();
                setCode("");
                setPromoMsg("");
              }}
            >
              Remove
            </button>
          )}
        </p>
      )}

      <Button
        variant="accent"
        fullWidth
        className="mt-5 rounded-xl"
        disabled={subtotal <= 0}
        onClick={checkout}
      >
        Proceed to Checkout
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        Or{" "}
        <Link href="/catalogue" className="font-medium text-ink underline">
          keep shopping
        </Link>
      </p>
    </aside>
  );
}
