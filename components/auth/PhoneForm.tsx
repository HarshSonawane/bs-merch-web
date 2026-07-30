"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useOrderStore } from "@/store/order-store";

export function PhoneForm() {
  const router = useRouter();
  const phone = useOrderStore((s) => s.phone);
  const setPhone = useOrderStore((s) => s.setPhone);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError("");
    setLoading(true);
    // TODO: backend OTP — send SMS
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    router.push("/otp");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <label className="flex w-full flex-col gap-1.5">
        <span className="text-sm font-medium text-ink">Mobile number</span>
        <div
          className={[
            "flex items-center rounded-2xl border bg-white transition-shadow",
            error
              ? "border-flame ring-2 ring-flame/30"
              : "border-neutral-200 focus-within:border-ink focus-within:ring-2 focus-within:ring-gold/40",
          ].join(" ")}
        >
          <span className="pl-4 pr-2 text-base font-medium text-muted">+91</span>
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="9876543210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
            }}
            className="w-full rounded-2xl bg-transparent py-3 pr-4 text-base text-ink outline-none placeholder:text-muted"
          />
        </div>
        {error ? (
          <span className="text-xs text-flame">{error}</span>
        ) : (
          <span className="text-xs text-muted">
            We&apos;ll text a one-time code. Demo only — no SMS sent.
          </span>
        )}
      </label>
      <Button type="submit" variant="flame" fullWidth disabled={loading}>
        {loading ? "Sending…" : "Send OTP"}
      </Button>
    </form>
  );
}
