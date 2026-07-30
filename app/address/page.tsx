"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { AddressForm } from "@/components/checkout/AddressForm";
import { Button } from "@/components/ui/Button";
import type { Address } from "@/lib/types";
import { useOrderStore } from "@/store/order-store";

function validate(address: Address): Partial<Record<keyof Address, string>> {
  const errors: Partial<Record<keyof Address, string>> = {};
  if (!address.name.trim()) errors.name = "Required";
  if (address.phone.replace(/\D/g, "").length !== 10)
    errors.phone = "Enter a 10-digit phone";
  if (!address.line1.trim()) errors.line1 = "Required";
  if (!address.city.trim()) errors.city = "Required";
  if (!address.state.trim()) errors.state = "Required";
  if (address.pincode.replace(/\D/g, "").length !== 6)
    errors.pincode = "Enter a 6-digit PIN";
  return errors;
}

export default function AddressPage() {
  const router = useRouter();
  const address = useOrderStore((s) => s.address);
  const setAddress = useOrderStore((s) => s.setAddress);
  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>(
    {}
  );

  function continueNext() {
    const next = validate(address);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    router.push("/payment");
  }

  return (
    <FunnelShell
      step="address"
      title="Delivery address"
      subtitle="Prefilled for demo — edit anything before paying."
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/quantity")}>
            Back
          </Button>
          <Button variant="flame" onClick={continueNext} className="sm:min-w-40">
            Continue
          </Button>
        </>
      }
    >
      <AddressForm value={address} onChange={setAddress} errors={errors} />
    </FunnelShell>
  );
}
