import type {
  PlacementPreset,
  Product,
  ProductCategory,
  ProductColor,
  ProductId,
} from "./types";

const TEE_COLORS: ProductColor[] = [
  { id: "beige", name: "Beige", hex: "#D6C3A8" },
  { id: "grey", name: "Grey", hex: "#9CA3AF" },
  { id: "black", name: "Black", hex: "#1A1A1A" },
  { id: "navy", name: "Navy", hex: "#1E3A5F" },
];

const POLO_COLORS: ProductColor[] = [
  { id: "navy", name: "Navy Blue", hex: "#1E3A5F" },
  { id: "white", name: "White", hex: "#F4F4F5" },
  { id: "black", name: "Black", hex: "#1A1A1A" },
  { id: "forest", name: "Forest", hex: "#2F5D50" },
];

const MUG_COLORS: ProductColor[] = [
  { id: "white", name: "Ceramic White", hex: "#FAFAFA" },
  { id: "black", name: "Matte Black", hex: "#222222" },
  { id: "gold", name: "Warm Gold", hex: "#E8B84A" },
  { id: "flame", name: "Flame", hex: "#FF3D00" },
];

const BOTTLE_COLORS: ProductColor[] = [
  { id: "black", name: "Matte Black", hex: "#222222" },
  { id: "slate", name: "Slate", hex: "#4A5568" },
  { id: "steel", name: "Steel", hex: "#C5CCD6" },
  { id: "white", name: "Frost White", hex: "#F5F5F5" },
];

const BAG_COLORS: ProductColor[] = [
  { id: "black", name: "Black", hex: "#2A2A2A" },
  { id: "navy", name: "Navy", hex: "#1E3A5F" },
  { id: "olive", name: "Olive", hex: "#6B7C4E" },
  { id: "sand", name: "Sand", hex: "#D6C3A8" },
];

const OFFICE_COLORS: ProductColor[] = [
  { id: "black", name: "Black", hex: "#2A2A2A" },
  { id: "navy", name: "Navy", hex: "#1E3A5F" },
  { id: "grey", name: "Charcoal", hex: "#4B5563" },
];

const KEY_COLORS: ProductColor[] = [
  { id: "white", name: "Pearl White", hex: "#F7F7F7" },
  { id: "silver", name: "Silver", hex: "#C0C0C0" },
  { id: "gold", name: "Gold", hex: "#D4A017" },
  { id: "black", name: "Black", hex: "#2A2A2A" },
];

const APPAREL_SIZES = ["S", "M", "L", "XL", "XXL"];

function apparelPlacements(): PlacementPreset[] {
  return [
    {
      id: "chest-center",
      label: "Chest Center",
      placement: { x: 0.5, y: 0.38, scale: 0.18, rotation: 0 },
    },
    {
      id: "upper-back",
      label: "Upper Back",
      placement: { x: 0.5, y: 0.32, scale: 0.22, rotation: 0 },
    },
    {
      id: "left-sleeve",
      label: "Left Sleeve",
      placement: { x: 0.28, y: 0.36, scale: 0.1, rotation: 0 },
    },
    {
      id: "right-sleeve",
      label: "Right Sleeve",
      placement: { x: 0.72, y: 0.36, scale: 0.1, rotation: 0 },
    },
    {
      id: "bottom-front",
      label: "Bottom of Front",
      placement: { x: 0.5, y: 0.62, scale: 0.14, rotation: 0 },
    },
    {
      id: "right-chest",
      label: "Right Chest",
      placement: { x: 0.62, y: 0.34, scale: 0.1, rotation: 0 },
    },
  ];
}

function centerPlacements(): PlacementPreset[] {
  return [
    {
      id: "front-center",
      label: "Front Center",
      placement: { x: 0.5, y: 0.42, scale: 0.16, rotation: 0 },
    },
    {
      id: "front-upper",
      label: "Upper Front",
      placement: { x: 0.5, y: 0.34, scale: 0.14, rotation: 0 },
    },
  ];
}

const TEE_ZONE = {
  left: 0.34,
  top: 0.3,
  width: 0.32,
  height: 0.24,
  logoFit: 0.58,
};

const MUG_ZONE = {
  left: 0.4,
  top: 0.34,
  width: 0.24,
  height: 0.26,
  logoFit: 0.55,
};

const BOTTLE_ZONE = {
  left: 0.38,
  top: 0.36,
  width: 0.24,
  height: 0.22,
  logoFit: 0.52,
};

const KEY_ZONE = {
  left: 0.38,
  top: 0.4,
  width: 0.24,
  height: 0.2,
  logoFit: 0.5,
};

export const PRODUCTS: Record<ProductId, Product> = {
  hoodie: {
    id: "hoodie",
    name: "Premium Core Hoodie",
    subtitle: "Sweatshirt • Fleece",
    description:
      "Soft organic cotton fleece with a relaxed fit — ideal for team kits and everyday brand wear.",
    category: "apparel",
    unitPrice: 1499,
    compareAtPrice: 1799,
    customizable: true,
    sizes: APPAREL_SIZES,
    placementPresets: apparelPlacements(),
    mockupKind: "tshirt",
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: TEE_COLORS,
    safeZone: TEE_ZONE,
    brandPreview: { top: "36%", left: "50%", width: "18%" },
  },
  polo: {
    id: "polo",
    name: "Premium Corporate Polo",
    subtitle: "Piqué cotton",
    description:
      "Breathable piqué polo with a clean collar — sharp for offices and client visits.",
    category: "apparel",
    unitPrice: 899,
    compareAtPrice: 1099,
    customizable: true,
    sizes: APPAREL_SIZES,
    placementPresets: apparelPlacements(),
    mockupKind: "tshirt",
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: POLO_COLORS,
    safeZone: TEE_ZONE,
    brandPreview: { top: "36%", left: "50%", width: "18%" },
  },
  tshirt: {
    id: "tshirt",
    name: "Organic Cotton Tee",
    subtitle: "Soft jersey",
    description: "Premium cotton tee with a front print zone for your logo.",
    category: "apparel",
    unitPrice: 499,
    customizable: true,
    sizes: APPAREL_SIZES,
    placementPresets: apparelPlacements(),
    mockupKind: "tshirt",
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: TEE_COLORS,
    safeZone: TEE_ZONE,
    brandPreview: { top: "36%", left: "50%", width: "18%" },
  },
  bottle: {
    id: "bottle",
    name: "Vacuum Insulated Bottle",
    subtitle: "Matte Black · 24oz",
    description: "Insulated bottle with a front brand panel that holds up all day.",
    category: "drinkware",
    unitPrice: 599,
    customizable: true,
    sizes: ["20oz", "24oz"],
    placementPresets: centerPlacements(),
    mockupKind: "bottle",
    mockupSrc: "/mockups/bottle.svg",
    gallerySrcs: ["/gallery/bottle.jpg"],
    colors: BOTTLE_COLORS,
    safeZone: BOTTLE_ZONE,
    brandPreview: { top: "44%", left: "50%", width: "14%" },
  },
  tumbler: {
    id: "tumbler",
    name: "Insulated Tech Tumbler",
    subtitle: "Matte Black · 20oz",
    description: "Spill-resistant tumbler built for desks, cars, and long meetings.",
    category: "drinkware",
    unitPrice: 549,
    customizable: true,
    sizes: ["16oz", "20oz"],
    placementPresets: centerPlacements(),
    mockupKind: "bottle",
    mockupSrc: "/mockups/bottle.svg",
    gallerySrcs: ["/gallery/bottle.jpg"],
    colors: BOTTLE_COLORS,
    safeZone: BOTTLE_ZONE,
    brandPreview: { top: "44%", left: "50%", width: "14%" },
  },
  mug: {
    id: "mug",
    name: "Ceramic Studio Mug",
    subtitle: "12oz ceramic",
    description: "Ceramic mug with a wrap-friendly print area for crisp logos.",
    category: "drinkware",
    unitPrice: 349,
    customizable: true,
    sizes: ["12oz"],
    placementPresets: centerPlacements(),
    mockupKind: "mug",
    mockupSrc: "/mockups/mug.svg",
    gallerySrcs: ["/gallery/mug.jpg"],
    colors: MUG_COLORS,
    safeZone: MUG_ZONE,
    brandPreview: { top: "42%", left: "47%", width: "14%" },
  },
  backpack: {
    id: "backpack",
    name: "Everyday Brand Backpack",
    subtitle: "Water-resistant nylon",
    description: "Laptop-ready pack with a clean front panel for embroidery or print.",
    category: "tech",
    unitPrice: 1899,
    customizable: true,
    sizes: ["One size"],
    placementPresets: centerPlacements(),
    mockupKind: "bottle",
    mockupSrc: "/mockups/bottle.svg",
    gallerySrcs: ["/gallery/bottle.jpg"],
    colors: BAG_COLORS,
    safeZone: BOTTLE_ZONE,
    brandPreview: { top: "40%", left: "50%", width: "16%" },
  },
  journal: {
    id: "journal",
    name: "Softbound Journal",
    subtitle: "A5 lined",
    description: "Matte softcover notebook — a quiet brand touch for desks and kits.",
    category: "office",
    unitPrice: 299,
    customizable: true,
    sizes: ["A5"],
    placementPresets: centerPlacements(),
    mockupKind: "keychain",
    mockupSrc: "/mockups/keychain.svg",
    gallerySrcs: ["/gallery/keychain.jpg"],
    colors: OFFICE_COLORS,
    safeZone: KEY_ZONE,
    brandPreview: { top: "48%", left: "50%", width: "12%" },
  },
  charger: {
    id: "charger",
    name: "Wireless Charger",
    subtitle: "15W pad",
    description: "Fast wireless pad with space for a subtle logo mark.",
    category: "tech",
    unitPrice: 1299,
    customizable: false,
    sizes: ["One size"],
    placementPresets: centerPlacements(),
    mockupKind: "keychain",
    mockupSrc: "/mockups/keychain.svg",
    gallerySrcs: ["/gallery/keychain.jpg"],
    colors: OFFICE_COLORS,
    safeZone: KEY_ZONE,
    brandPreview: { top: "48%", left: "50%", width: "12%" },
  },
  tote: {
    id: "tote",
    name: "Canvas Brand Tote",
    subtitle: "Heavy canvas",
    description: "Sturdy tote for events, swag bags, and everyday carry.",
    category: "gift-sets",
    unitPrice: 449,
    customizable: true,
    sizes: ["One size"],
    placementPresets: apparelPlacements().slice(0, 3),
    mockupKind: "tshirt",
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: BAG_COLORS,
    safeZone: TEE_ZONE,
    brandPreview: { top: "40%", left: "50%", width: "20%" },
  },
  keychain: {
    id: "keychain",
    name: "Metal Logo Keychain",
    subtitle: "Die-struck tag",
    description: "Metal tag with a centered logo stamp — small item, big recall.",
    category: "gift-sets",
    unitPrice: 199,
    customizable: true,
    sizes: ["One size"],
    placementPresets: centerPlacements(),
    mockupKind: "keychain",
    mockupSrc: "/mockups/keychain.svg",
    gallerySrcs: ["/gallery/keychain.jpg"],
    colors: KEY_COLORS,
    safeZone: KEY_ZONE,
    brandPreview: { top: "48%", left: "50%", width: "12%" },
  },
  cap: {
    id: "cap",
    name: "Structured Cap",
    subtitle: "Cotton twill",
    description: "Clean structured cap with front panel space for embroidery.",
    category: "apparel",
    unitPrice: 599,
    customizable: true,
    sizes: ["One size"],
    placementPresets: [
      {
        id: "front-panel",
        label: "Front Panel",
        placement: { x: 0.5, y: 0.4, scale: 0.14, rotation: 0 },
      },
      {
        id: "side",
        label: "Side Mark",
        placement: { x: 0.68, y: 0.42, scale: 0.08, rotation: 0 },
      },
    ],
    mockupKind: "tshirt",
    mockupSrc: "/mockups/tshirt.svg",
    gallerySrcs: ["/gallery/tshirt.jpg"],
    colors: TEE_COLORS,
    safeZone: TEE_ZONE,
    brandPreview: { top: "38%", left: "50%", width: "16%" },
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);

/** Original kit SKUs for the Welcome Kit funnel bundle */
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
  unitPrice: KIT_PRODUCT_IDS.reduce(
    (sum, id) => sum + PRODUCTS[id].unitPrice,
    0
  ) - 200,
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

export function defaultSize(productId: ProductId): string {
  return getProduct(productId).sizes[0] ?? "One size";
}

export function lineTotal(productId: ProductId, quantity: number): number {
  return getProduct(productId).unitPrice * quantity;
}

/** Sensible starting logo size / position for the design canvas */
export function defaultPlacementFor(productId: ProductId) {
  const product = getProduct(productId);
  const preset = product.placementPresets[0];
  if (preset) return { ...preset.placement };
  const zone = product.safeZone;
  return {
    x: zone.left + zone.width / 2,
    y: zone.top + zone.height / 2,
    scale: zone.width * zone.logoFit,
    rotation: 0,
  };
}

export function filterProducts(
  category: "all" | ProductCategory,
  query = ""
): Product[] {
  const q = query.trim().toLowerCase();
  return PRODUCT_LIST.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });
}

export function relatedProducts(productId: ProductId, limit = 4): Product[] {
  const product = getProduct(productId);
  const same = PRODUCT_LIST.filter(
    (p) => p.id !== productId && p.category === product.category
  );
  const rest = PRODUCT_LIST.filter(
    (p) => p.id !== productId && p.category !== product.category
  );
  return [...same, ...rest].slice(0, limit);
}

export function categoryLabel(category: ProductCategory): string {
  const map: Record<ProductCategory, string> = {
    apparel: "Apparel",
    office: "Office Essentials",
    tech: "Tech & Gear",
    drinkware: "Drinkware",
    "gift-sets": "Gift Sets",
  };
  return map[category];
}
