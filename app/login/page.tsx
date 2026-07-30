"use client";

import { FunnelShell } from "@/components/funnel/FunnelShell";
import { PhoneForm } from "@/components/auth/PhoneForm";

export default function LoginPage() {
  return (
    <FunnelShell
      step="login"
      title="Enter your mobile"
      subtitle="Sign in with OTP to design and order branded merch."
    >
      <PhoneForm />
    </FunnelShell>
  );
}
