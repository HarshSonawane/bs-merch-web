import type { Product, ProductColor, ProductId } from "./types";

const TEE_COLORS: ProductColor[] = [
  { id: "white", name: "Cloud White", hex: "#F4F4F5" },
  { id: "ink", name: "Ink Black", hex: "#1A1A1A" },
  { id: "navy", name: "Navy", hex: "#1E3A5F" },
  { id: "sand", name: "Sand", hex: "#D6C3A8" },
];

const MUG_COLORS: ProductColor[] = [
  { id: "white", name: "Ceramic White", hex: "#FAFAFA" },
  { id: "black", name: "Matte Black", hex: "#222222" },
  { id: "gold", name: "Warm Gold", hex: "#E8B84A" },
  { id: "flame", name: "Flame", hex: "#FF3D00" },
];

const BOTTLE_COLORS: ProductColor[] = [
  { id: "white", name: "Frost White", hex: "#F5F5F5" },
  { id: "slate", name: "Slate", hex: "#4A5568" },
  { id: "steel", name: "Steel", hex: "#C5CCD6" },
  { id: "forest", name: "Forest", hex: "#2F5D50" },
];

const KEY_COLORS: ProductColor[] = [
  { id: "white", name: "Pearl White", hex: "#F7F7F7" },
  { id: "silver", name: "Silver", hex: "#C0C0C0" },
  { id: "gold", name: "Gold", hex: "#D4A017" },
  { id: "black", name: "Black", hex: "#2A2A2A" },
];

export const PRODUCTS: Record<ProductId, Product> = {
  tshirt: {
    id: "tshirt",
    name: "T-Shirt",
    description: "Premium cotton tee with front print zone",
    unitPrice: 499,
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: TEE_COLORS,
    safeZone: {
      left: 0.34,
      top: 0.3,
      width: 0.32,
      height: 0.24,
      logoFit: 0.58,
    },
    brandPreview: { top: "36%", left: "50%", width: "18%" },
  },
  mug: {
    id: "mug",
    name: "Mug",
    description: "Ceramic mug with wrap-friendly print area",
    unitPrice: 349,
    mockupSrc: "/mockups/mug.svg",
    gallerySrcs: ["/gallery/mug.jpg"],
    colors: MUG_COLORS,
    safeZone: {
      left: 0.4,
      top: 0.34,
      width: 0.24,
      height: 0.26,
      logoFit: 0.55,
    },
    brandPreview: { top: "42%", left: "47%", width: "14%" },
  },
  bottle: {
    id: "bottle",
    name: "Water Bottle",
    description: "Insulated bottle with front brand panel",
    unitPrice: 599,
    mockupSrc: "/mockups/bottle.svg",
    gallerySrcs: ["/gallery/bottle.jpg"],
    colors: BOTTLE_COLORS,
    safeZone: {
      left: 0.38,
      top: 0.36,
      width: 0.24,
      height: 0.22,
      logoFit: 0.52,
    },
    brandPreview: { top: "44%", left: "50%", width: "14%" },
  },
  keychain: {
    id: "keychain",
    name: "Keychain",
    description: "Metal tag with centered logo stamp",
    unitPrice: 199,
    mockupSrc: "/mockups/keychain.svg",
    gallerySrcs: ["/gallery/keychain.jpg"],
    colors: KEY_COLORS,
    safeZone: {
      left: 0.38,
      top: 0.4,
      width: 0.24,
      height: 0.2,
      logoFit: 0.5,
    },
    brandPreview: { top: "48%", left: "50%", width: "12%" },
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);

export const KIT_PRODUCT_IDS: ProductId[] = [
  "tshirt",
  "mug",
  "bottle",
  "keychain",
];

export const WELCOME_KIT = {
  id: "welcome-kit" as const,
  name: "Welcome Kit",
  description: "T-shirt, mug, bottle & keychain — ready for day one",
  unitPrice: PRODUCT_LIST.reduce((sum, p) => sum + p.unitPrice, 0) - 200,
  productIds: KIT_PRODUCT_IDS,
};

export function getProduct(id: ProductId): Product {
  return PRODUCTS[id];
}

export function getProductColor(
  productId: ProductId,
  colorId: string
): ProductColor {
  const product = getProduct(productId);
  return product.colors.find((c) => c.id === colorId) ?? product.colors[0];
}

export function defaultColorId(productId: ProductId): string {
  return getProduct(productId).colors[0].id;
}

export function lineTotal(productId: ProductId, quantity: number): number {
  return getProduct(productId).unitPrice * quantity;
}

/** Sensible starting logo size / position for the design canvas */
export function defaultPlacementFor(productId: ProductId) {
  const zone = getProduct(productId).safeZone;
  return {
    x: zone.left + zone.width / 2,
    y: zone.top + zone.height / 2,
    scale: zone.width * zone.logoFit,
    rotation: 0,
  };
}
