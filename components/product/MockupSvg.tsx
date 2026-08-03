"use client";

import { getProduct } from "@/lib/products";
import type { ProductId } from "@/lib/types";

type MockupSvgProps = {
  productId: ProductId;
  color: string;
  className?: string;
};

function shade(hex: string, amount: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (n & 255) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/** Inline mockups so fill color actually applies (unlike <img> SVG). */
export function MockupSvg({ productId, color, className = "" }: MockupSvgProps) {
  const deep = shade(color, -28);
  const soft = shade(color, 18);
  const stroke = "#1A1A1A";
  const kind = getProduct(productId).mockupKind;

  const common = {
    className: `h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.18)] ${className}`,
    viewBox: "0 0 400 480",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  if (kind === "tshirt") {
    return (
      <svg {...common}>
        <path
          d="M120 70 L80 120 L110 140 L110 420 L290 420 L290 140 L320 120 L280 70 L240 95 L240 70 L160 70 L160 95 Z"
          fill={color}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <path
          d="M200 95 L200 420"
          stroke={deep}
          strokeWidth="28"
          opacity="0.12"
        />
        <path
          d="M160 70 Q200 95 240 70"
          fill={soft}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <path
          d="M110 140 L110 200 L160 175 Z"
          fill={deep}
          opacity="0.14"
        />
        <path
          d="M290 140 L290 200 L240 175 Z"
          fill={deep}
          opacity="0.14"
        />
      </svg>
    );
  }

  if (kind === "mug") {
    return (
      <svg {...common}>
        <path
          d="M120 120 H260 V360 Q260 390 230 390 H150 Q120 390 120 360 Z"
          fill={color}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <path
          d="M120 120 H260 V200 H120 Z"
          fill={deep}
          opacity="0.1"
        />
        <path
          d="M260 160 H300 Q330 160 330 200 V280 Q330 320 300 320 H260"
          fill={soft}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <ellipse
          cx="190"
          cy="120"
          rx="70"
          ry="14"
          fill={soft}
          stroke={stroke}
          strokeWidth="2"
        />
        <ellipse
          cx="190"
          cy="120"
          rx="52"
          ry="8"
          fill={deep}
          opacity="0.2"
        />
      </svg>
    );
  }

  if (kind === "bottle") {
    return (
      <svg {...common}>
        <rect
          x="175"
          y="50"
          width="50"
          height="40"
          rx="6"
          fill={deep}
          stroke={stroke}
          strokeWidth="2"
        />
        <path
          d="M155 90 H245 L255 130 V400 Q255 420 235 420 H165 Q145 420 145 400 V130 Z"
          fill={color}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <path
          d="M155 90 H245 L255 130 V220 H145 V130 Z"
          fill={soft}
          opacity="0.35"
        />
        <path
          d="M210 130 V400"
          stroke={deep}
          strokeWidth="22"
          opacity="0.12"
        />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="200" cy="100" r="28" fill="none" stroke={stroke} strokeWidth="6" />
      <circle cx="200" cy="100" r="10" fill={deep} stroke={stroke} strokeWidth="2" />
      <rect
        x="155"
        y="140"
        width="90"
        height="130"
        rx="12"
        fill={color}
        stroke={stroke}
        strokeWidth="2.5"
      />
      <rect
        x="155"
        y="140"
        width="90"
        height="36"
        rx="12"
        fill={deep}
        opacity="0.12"
      />
      <line x1="200" y1="128" x2="200" y2="140" stroke={stroke} strokeWidth="4" />
    </svg>
  );
}
