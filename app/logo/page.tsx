"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FunnelShell } from "@/components/funnel/FunnelShell";
import { Button } from "@/components/ui/Button";
import { useOrderStore } from "@/store/order-store";

const ACCEPTED = ["image/png", "image/svg+xml"];

function isAccepted(file: File) {
  return ACCEPTED.includes(file.type) || /\.(png|svg)$/i.test(file.name);
}

export default function LogoPage() {
  const router = useRouter();
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const logoFileName = useOrderStore((s) => s.logoFileName);
  const logoSource = useOrderStore((s) => s.logoSource);
  const setLogo = useOrderStore((s) => s.setLogo);
  const clearLogo = useOrderStore((s) => s.clearLogo);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!isAccepted(file)) {
      setError("Please upload a PNG or SVG file.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogo(reader.result, file.name, "upload");
      }
    };
    reader.readAsDataURL(file);
  }

  const sourceLabel =
    logoSource === "api"
      ? "From your account"
      : logoSource === "upload"
        ? "Uploaded"
        : null;

  return (
    <FunnelShell
      step="logo"
      title={logoSrc ? "Your logo" : "Upload your logo"}
      subtitle={
        logoSrc
          ? "We’ll keep using this logo across your order. Replace it anytime."
          : "PNG or SVG works best. You’ll place it on each product next."
      }
      footer={
        <>
          <Button variant="ghost" onClick={() => router.push("/otp")}>
            Back
          </Button>
          <Button
            variant="flame"
            disabled={!logoSrc}
            onClick={() => {
              const items = useOrderStore.getState().lineItems;
              router.push(items.length > 0 ? "/design" : "/catalog");
            }}
            className="sm:min-w-40"
          >
            {logoSrc ? "Use this logo" : "Continue"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <input
          ref={inputRef}
          type="file"
          accept=".png,.svg,image/png,image/svg+xml"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />

        {logoSrc ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-neutral-200 bg-surface p-8">
            {sourceLabel && (
              <span className="rounded-full bg-gold/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                {sourceLabel} · saved
              </span>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Brand logo"
              className="max-h-40 max-w-full object-contain"
            />
            <p className="text-sm text-muted">{logoFileName}</p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => inputRef.current?.click()}>
                Replace
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  clearLogo();
                  if (inputRef.current) inputRef.current.value = "";
                }}
              >
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragEnter={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              onFile(e.dataTransfer.files?.[0]);
            }}
            className={[
              "btn-press flex min-h-56 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed px-6 py-10 text-center transition-colors",
              dragging
                ? "border-gold bg-gold/10"
                : "border-neutral-300 bg-surface/50 hover:border-gold hover:bg-gold/5",
            ].join(" ")}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-light text-ink shadow-sm">
              +
            </span>
            <span className="font-semibold text-ink">Select or drop logo</span>
            <span className="text-sm text-muted">PNG or SVG · max clarity</span>
          </button>
        )}

        {error && <p className="text-sm text-flame">{error}</p>}
      </div>
    </FunnelShell>
  );
}
