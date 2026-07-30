export type ProductId = "tshirt" | "mug" | "bottle" | "keychain";

/** Where the active brand logo came from — upload today, API later */
export type LogoSource = "upload" | "api";

export type ProductColor = {
  id: string;
  name: string;
  hex: string;
};

export type Placement = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
};

export type LineItem = {
  id: string;
  productId: ProductId;
  source: "single" | "kit";
  quantity: number;
  colorId: string;
  placement: Placement;
};

export type Address = {
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
};

export type Product = {
  id: ProductId;
  name: string;
  description: string;
  unitPrice: number;
  mockupSrc: string;
  /** Real product photos for carousel (after SVG mockup) */
  gallerySrcs: string[];
  colors: ProductColor[];
  safeZone: {
    left: number;
    top: number;
    width: number;
    height: number;
    /** Logo size as fraction of the safe zone (0–1) */
    logoFit: number;
  };
  /** Normalized logo overlay on showcase mockups */
  brandPreview: { top: string; left: string; width: string };
};

export const DEFAULT_PLACEMENT: Placement = {
  x: 0.5,
  y: 0.4,
  scale: 0.16,
  rotation: 0,
};

export const DEMO_ADDRESS: Address = {
  name: "Acme Corp",
  phone: "9876543210",
  line1: "12 MG Road",
  line2: "Near Metro Station",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560001",
};

export const FUNNEL_STEPS = [
  { key: "login", label: "Mobile", href: "/login" },
  { key: "otp", label: "OTP", href: "/otp" },
  { key: "logo", label: "Logo", href: "/logo" },
  { key: "catalog", label: "Items", href: "/catalog" },
  { key: "design", label: "Design", href: "/design" },
  { key: "quantity", label: "Qty", href: "/quantity" },
  { key: "address", label: "Address", href: "/address" },
  { key: "payment", label: "Pay", href: "/payment" },
] as const;

export type FunnelStepKey = (typeof FUNNEL_STEPS)[number]["key"];
