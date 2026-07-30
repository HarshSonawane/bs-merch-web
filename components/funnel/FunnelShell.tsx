"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/brand/Logo";
import { StepProgress } from "@/components/ui/StepProgress";
import { useOrderStore } from "@/store/order-store";
import type { FunnelStepKey } from "@/lib/types";

type FunnelShellProps = {
  step: FunnelStepKey;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

function canAccess(
  step: FunnelStepKey,
  state: ReturnType<typeof useOrderStore.getState>
): FunnelStepKey | null {
  if (step === "login") return null;
  if (!state.phone) return "login";
  if (step === "otp") return null;
  if (!state.authenticated) return "otp";
  if (step === "logo") return null;
  if (!state.logoSrc) return "logo";
  if (step === "catalog") return null;
  if (state.lineItems.length === 0) return "catalog";
  return null;
}

export function FunnelShell({
  step,
  title,
  subtitle,
  children,
  footer,
}: FunnelShellProps) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const redirect = canAccess(step, useOrderStore.getState());
    if (redirect) router.replace(`/${redirect}`);
  }, [hydrated, step, router]);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-white">
        <div className="h-8 w-8 animate-pulse rounded-full bg-gold/60" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <header className="sticky top-0 z-20 border-b border-neutral-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <BrandLogo size="sm" href="/" />
        </div>
        <div className="mx-auto max-w-3xl px-4 pb-3 sm:px-6">
          <StepProgress current={step} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6">
        <div className="animate-fade-up mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <div className="animate-fade-up flex-1" style={{ animationDelay: "60ms" }}>
          {children}
        </div>
      </main>

      {footer && (
        <footer className="sticky bottom-0 border-t border-neutral-100 bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            {footer}
          </div>
        </footer>
      )}
    </div>
  );
}
