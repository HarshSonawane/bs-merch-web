"use client";

import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { useOrderStore } from "@/store/order-store";

export default function SuccessPage() {
  const router = useRouter();
  const resetOrder = useOrderStore((s) => s.resetOrder);

  function startOver() {
    resetOrder();
    router.push("/");
  }

  return (
    <div className="warm-wash flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="animate-fade-up flex max-w-md flex-col items-center gap-6">
        <BrandLogo size="lg" href={null} />
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl font-semibold text-ink">
          ✓
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-ink">
          Order placed
        </h1>
        <p className="text-muted">
          Thanks — your custom merch order is confirmed for this demo. Your logo
          stays saved for the next order.
        </p>
        <Button variant="flame" onClick={startOver}>
          Start new order
        </Button>
      </div>
    </div>
  );
}
