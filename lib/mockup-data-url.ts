import { getProduct } from "@/lib/products";
import type { MockupKind, ProductId } from "@/lib/types";

/** Build a tinted product mockup as a data-URL for Fabric.js */
export function coloredMockupDataUrl(productId: ProductId, hex: string): string {
  const kind = getProduct(productId).mockupKind;
  const svg = mockupSvgMarkup(kind, hex);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function mockupSvgMarkup(kind: MockupKind, color: string): string {
  const bg = `<rect width="400" height="480" fill="#F0F0F0"/>`;
  if (kind === "tshirt") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">${bg}
      <path d="M120 70 L80 120 L110 140 L110 420 L290 420 L290 140 L320 120 L280 70 L240 95 L240 70 L160 70 L160 95 Z" fill="${color}" stroke="#0A0A0A" stroke-width="2.5"/>
      <path d="M160 70 Q200 95 240 70" fill="${color}" stroke="#0A0A0A" stroke-width="2.5" opacity="0.9"/>
    </svg>`;
  }
  if (kind === "mug") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">${bg}
      <path d="M120 120 H260 V360 Q260 390 230 390 H150 Q120 390 120 360 Z" fill="${color}" stroke="#0A0A0A" stroke-width="2.5"/>
      <path d="M260 160 H300 Q330 160 330 200 V280 Q330 320 300 320 H260" fill="none" stroke="#0A0A0A" stroke-width="2.5"/>
      <ellipse cx="190" cy="120" rx="70" ry="14" fill="${color}" stroke="#0A0A0A" stroke-width="2" opacity="0.9"/>
    </svg>`;
  }
  if (kind === "bottle") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">${bg}
      <rect x="175" y="50" width="50" height="40" rx="6" fill="${color}" stroke="#0A0A0A" stroke-width="2" opacity="0.8"/>
      <path d="M155 90 H245 L255 130 V400 Q255 420 235 420 H165 Q145 420 145 400 V130 Z" fill="${color}" stroke="#0A0A0A" stroke-width="2.5"/>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">${bg}
    <circle cx="200" cy="100" r="28" fill="none" stroke="#0A0A0A" stroke-width="6"/>
    <circle cx="200" cy="100" r="10" fill="${color}" stroke="#0A0A0A" stroke-width="2"/>
    <rect x="155" y="140" width="90" height="130" rx="12" fill="${color}" stroke="#0A0A0A" stroke-width="2.5"/>
  </svg>`;
}
