"use client";

import { useRef, useState } from "react";
import { useOrderStore } from "@/store/order-store";

const ACCEPTED = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/svg+xml",
  "application/pdf",
];

function isAccepted(file: File) {
  return (
    ACCEPTED.includes(file.type) ||
    /\.(png|jpe?g|svg|pdf)$/i.test(file.name)
  );
}

export function LogoUploadPanel() {
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const logoFileName = useOrderStore((s) => s.logoFileName);
  const setLogo = useOrderStore((s) => s.setLogo);
  const clearLogo = useOrderStore((s) => s.clearLogo);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function onFile(file: File | undefined) {
    if (!file) return;
    if (!isAccepted(file)) {
      setError("Please upload SVG, PNG, JPG, or PDF (up to 10MB).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File must be under 10MB.");
      return;
    }
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      setError("PDF received — preview uses PNG/SVG/JPG. Convert or upload an image for placement.");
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

  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">Bizness Logo</h3>
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.svg,.pdf,image/png,image/jpeg,image/svg+xml,application/pdf"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0])}
      />

      {logoSrc ? (
        <div className="mt-3 flex items-center gap-4 rounded-xl border border-neutral-200 bg-surface/60 p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Brand logo"
            className="h-14 w-14 object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">
              {logoFileName || "Logo uploaded"}
            </p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="text-xs font-semibold text-accent hover:underline"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => {
                  clearLogo();
                  if (inputRef.current) inputRef.current.value = "";
                }}
                className="text-xs font-semibold text-muted hover:underline"
              >
                Remove
              </button>
            </div>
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
            "btn-press mt-3 flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors",
            dragging
              ? "border-accent bg-accent/5"
              : "border-neutral-300 bg-surface/40 hover:border-accent",
          ].join(" ")}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-accent shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 16V6M12 6l-4 4M12 6l4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold text-ink">Upload your logo</span>
          <span className="text-xs text-muted">
            SVG, PNG, JPG, PDF · up to 10MB
          </span>
        </button>
      )}
      {error && <p className="mt-2 text-xs text-flame">{error}</p>}
    </div>
  );
}
