"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { Button } from "@/components/ui/Button";
import { useOrderStore } from "@/store/order-store";

export default function PaymentPage() {
  const router = useRouter();
  const lineItems = useOrderStore((s) => s.lineItems);
  const selectedKit = useOrderStore((s) => s.selectedKit);
  const kitQty = useOrderStore((s) => s.kitQty);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const address = useOrderStore((s) => s.address);
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    // TODO: Razorpay/Stripe
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    router.push("/success");
  }

  return (
    <FunnelShell
      step="payment"
      title="Review & pay"
      subtitle="Confirm your order. Payment is stubbed for this demo."
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/address")}>
            Back
          </Button>
          <Button
            variant="flame"
            onClick={pay}
            disabled={loading}
            className="sm:min-w-40"
          >
            {loading ? "Processing…" : "Make Payment"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <OrderSummary
          lineItems={lineItems}
          selectedKit={selectedKit}
          kitQty={kitQty}
          logoSrc={logoSrc}
        />
        <div className="rounded-3xl border border-neutral-200 bg-surface/50 p-5 text-sm text-muted">
          <p className="font-medium text-ink">Ship to</p>
          <p className="mt-1">
            {address.name}
            <br />
            {address.line1}
            {address.line2 ? `, ${address.line2}` : ""}
            <br />
            {address.city}, {address.state} {address.pincode}
            <br />
            +91 {address.phone}
          </p>
        </div>
      </div>
    </FunnelShell>
  );
}
