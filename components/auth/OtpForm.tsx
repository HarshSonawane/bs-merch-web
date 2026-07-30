"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { formatPhoneDisplay } from "@/lib/format";
import { useOrderStore } from "@/store/order-store";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export function OtpForm() {
  const router = useRouter();
  const phone = useOrderStore((s) => s.phone);
  const verifyOtp = useOrderStore((s) => s.verifyOtp);
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  function setDigitAt(index: number, value: string) {
    const char = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = char;
    setDigits(next);
    setError("");
    if (char && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  }

  function onKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  function onPaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((c, i) => {
      next[i] = c;
    });
    setDigits(next);
    inputsRef.current[Math.min(pasted.length, OTP_LENGTH) - 1]?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Enter the 6-digit code");
      return;
    }
    setLoading(true);
    // TODO: backend OTP — verify
    await new Promise((r) => setTimeout(r, 400));
    const ok = verifyOtp(code);
    if (!ok) {
      setLoading(false);
      setError("Invalid code. Try 123456 for demo.");
      return;
    }

    // Keep an existing logo; otherwise try API hydrate (stub returns null today)
    const hasLogo = await useOrderStore.getState().ensureLogo();
    setLoading(false);
    router.push(hasLogo ? "/catalog" : "/logo");
  }

  async function resend() {
    if (cooldown > 0) return;
    // TODO: backend OTP — resend
    setCooldown(RESEND_SECONDS);
    setDigits(Array(OTP_LENGTH).fill(""));
    setError("");
    inputsRef.current[0]?.focus();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <p className="text-sm text-muted">
        Code sent to{" "}
        <span className="font-medium text-ink">
          {formatPhoneDisplay(phone || "0000000000")}
        </span>
      </p>

      <div className="flex justify-between gap-2 sm:gap-3" onPaste={onPaste}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => setDigitAt(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            className="h-12 w-10 rounded-xl border border-neutral-200 bg-white text-center text-lg font-semibold text-ink outline-none focus:border-ink focus:ring-2 focus:ring-gold/40 sm:h-14 sm:w-12"
          />
        ))}
      </div>

      {error && <p className="text-xs text-flame">{error}</p>}
      <p className="text-xs text-muted">Demo code: 123456</p>

      <Button type="submit" variant="flame" fullWidth disabled={loading}>
        {loading ? "Verifying…" : "Verify OTP"}
      </Button>

      <button
        type="button"
        onClick={resend}
        disabled={cooldown > 0}
        className="text-sm font-medium text-ink underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
      >
        {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
      </button>
    </form>
  );
}
