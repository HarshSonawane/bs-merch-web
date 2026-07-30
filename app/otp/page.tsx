"use client";

import { FunnelShell } from "@/components/funnel/FunnelShell";
import { OtpForm } from "@/components/auth/OtpForm";

export default function OtpPage() {
  return (
    <FunnelShell
      step="otp"
      title="Verify OTP"
      subtitle="Enter the 6-digit code to continue."
    >
      <OtpForm />
    </FunnelShell>
  );
}
