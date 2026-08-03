"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  KIT_PRODUCT_IDS,
  defaultColorId,
  defaultPlacementFor,
  defaultSize,
} from "@/lib/products";
import { fetchAccountLogo } from "@/lib/logo-api";
import {
  DEMO_ADDRESS,
  type Address,
  type LineItem,
  type LogoSource,
  type Placement,
  type ProductId,
} from "@/lib/types";

export type AddToCartInput = {
  productId: ProductId;
  colorId: string;
  size?: string;
  quantity?: number;
  placementPresetId?: string;
  placement?: Placement;
};

type OrderState = {
  phone: string;
  authenticated: boolean;
  logoSrc: string | null;
  logoFileName: string | null;
  logoSource: LogoSource | null;
  selectedKit: boolean;
  kitQty: number;
  lineItems: LineItem[];
  address: Address;
  activeLineId: string | null;
  pendingProductId: ProductId | null;
  /** Landing / showcase color picks — survives navigation */
  showcaseColors: Partial<Record<ProductId, string>>;
  wishlistIds: ProductId[];
  promoCode: string;
  promoDiscountPct: number;

  setPhone: (phone: string) => void;
  verifyOtp: (otp: string) => boolean;
  setLogo: (src: string, fileName: string, source?: LogoSource) => void;
  clearLogo: () => void;
  ensureLogo: () => Promise<boolean>;
  toggleProduct: (productId: ProductId) => void;
  toggleKit: () => void;
  addToCart: (input: AddToCartInput) => string;
  removeLine: (lineId: string) => void;
  updatePlacement: (lineId: string, placement: Placement) => void;
  /** Per-item qty for singles only */
  setQty: (lineId: string, quantity: number) => void;
  /** One qty for the whole Welcome Kit */
  setKitQty: (quantity: number) => void;
  setColor: (lineId: string, colorId: string) => void;
  setProductColor: (
    productId: ProductId,
    source: "single" | "kit",
    colorId: string
  ) => void;
  setAddress: (address: Partial<Address>) => void;
  setActiveLineId: (id: string | null) => void;
  startOrder: (productId?: ProductId) => void;
  setShowcaseColor: (productId: ProductId, colorId: string) => void;
  toggleWishlist: (productId: ProductId) => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  resetOrder: () => void;
  reset: () => void;
};

function makeLineId(productId: ProductId, source: "single" | "kit") {
  return `${source}-${productId}`;
}

function createLine(
  productId: ProductId,
  source: "single" | "kit",
  quantity = 1,
  colorId?: string,
  size?: string
): LineItem {
  return {
    id: makeLineId(productId, source),
    productId,
    source,
    quantity,
    colorId: colorId ?? defaultColorId(productId),
    size: size ?? defaultSize(productId),
    placement: defaultPlacementFor(productId),
  };
}

const initialState = {
  phone: "",
  authenticated: false,
  logoSrc: null as string | null,
  logoFileName: null as string | null,
  logoSource: null as LogoSource | null,
  selectedKit: false,
  kitQty: 1,
  lineItems: [] as LineItem[],
  address: { ...DEMO_ADDRESS },
  activeLineId: null as string | null,
  pendingProductId: null as ProductId | null,
  showcaseColors: {} as Partial<Record<ProductId, string>>,
  wishlistIds: [] as ProductId[],
  promoCode: "",
  promoDiscountPct: 0,
};

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setPhone: (phone) => set({ phone: phone.replace(/\D/g, "").slice(0, 10) }),

      // TODO: backend OTP
      verifyOtp: (otp) => {
        const cleaned = otp.replace(/\D/g, "");
        if (cleaned.length !== 6) return false;
        if (cleaned === "123456" || cleaned.length === 6) {
          set({ authenticated: true });
          return true;
        }
        return false;
      },

      setLogo: (src, fileName, source = "upload") =>
        set({ logoSrc: src, logoFileName: fileName, logoSource: source }),

      clearLogo: () =>
        set({ logoSrc: null, logoFileName: null, logoSource: null }),

      ensureLogo: async () => {
        const { logoSrc } = get();
        if (logoSrc) return true;
        const fromApi = await fetchAccountLogo();
        if (fromApi) {
          get().setLogo(fromApi.src, fromApi.fileName, fromApi.source);
          return true;
        }
        return false;
      },

      toggleProduct: (productId) => {
        const { lineItems, activeLineId } = get();
        const existing = lineItems.find(
          (l) => l.productId === productId && l.source === "single"
        );
        if (existing) {
          const next = lineItems.filter((l) => l.id !== existing.id);
          set({
            lineItems: next,
            activeLineId:
              activeLineId === existing.id
                ? next[0]?.id ?? null
                : activeLineId,
          });
        } else {
          const line = createLine(productId, "single");
          set({
            lineItems: [...lineItems, line],
            activeLineId: activeLineId ?? line.id,
          });
        }
      },

      addToCart: (input) => {
        const quantity = Math.max(1, input.quantity ?? 1);
        const size = input.size ?? defaultSize(input.productId);
        const placement =
          input.placement ?? defaultPlacementFor(input.productId);
        const { lineItems, activeLineId } = get();

        const match = lineItems.find(
          (l) =>
            l.source === "single" &&
            l.productId === input.productId &&
            l.colorId === input.colorId &&
            (l.size ?? defaultSize(l.productId)) === size &&
            (l.placementPresetId ?? "") === (input.placementPresetId ?? "")
        );

        if (match) {
          const next = lineItems.map((l) =>
            l.id === match.id
              ? { ...l, quantity: l.quantity + quantity, placement }
              : l
          );
          set({ lineItems: next, activeLineId: match.id });
          return match.id;
        }

        const id = `cart-${input.productId}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;
        const line: LineItem = {
          id,
          productId: input.productId,
          source: "single",
          quantity,
          colorId: input.colorId,
          size,
          placementPresetId: input.placementPresetId,
          placement,
        };
        set({
          lineItems: [...lineItems, line],
          activeLineId: activeLineId ?? id,
        });
        return id;
      },

      removeLine: (lineId) => {
        const { lineItems, activeLineId } = get();
        const next = lineItems.filter((l) => l.id !== lineId);
        const removed = lineItems.find((l) => l.id === lineId);
        const patch: Partial<OrderState> = {
          lineItems: next,
          activeLineId:
            activeLineId === lineId ? next[0]?.id ?? null : activeLineId,
        };
        if (removed?.source === "kit") {
          const stillKit = next.some((l) => l.source === "kit");
          if (!stillKit) patch.selectedKit = false;
        }
        set(patch);
      },

      toggleKit: () => {
        const { selectedKit, lineItems, activeLineId, kitQty } = get();
        if (selectedKit) {
          const next = lineItems.filter((l) => l.source !== "kit");
          set({
            selectedKit: false,
            lineItems: next,
            activeLineId:
              activeLineId && next.some((l) => l.id === activeLineId)
                ? activeLineId
                : next[0]?.id ?? null,
          });
        } else {
          const kitLines = KIT_PRODUCT_IDS.map((id) =>
            createLine(id, "kit", kitQty)
          );
          const next = [
            ...lineItems.filter((l) => l.source !== "kit"),
            ...kitLines,
          ];
          set({
            selectedKit: true,
            lineItems: next,
            activeLineId: activeLineId ?? kitLines[0]?.id ?? null,
          });
        }
      },

      updatePlacement: (lineId, placement) =>
        set({
          lineItems: get().lineItems.map((l) =>
            l.id === lineId ? { ...l, placement } : l
          ),
        }),

      setQty: (lineId, quantity) =>
        set({
          lineItems: get().lineItems.map((l) =>
            l.id === lineId && l.source === "single"
              ? { ...l, quantity: Math.max(1, quantity) }
              : l
          ),
        }),

      setKitQty: (quantity) => {
        const qty = Math.max(1, quantity);
        set({
          kitQty: qty,
          lineItems: get().lineItems.map((l) =>
            l.source === "kit" ? { ...l, quantity: qty } : l
          ),
        });
      },

      setColor: (lineId, colorId) =>
        set({
          lineItems: get().lineItems.map((l) =>
            l.id === lineId ? { ...l, colorId } : l
          ),
        }),

      setProductColor: (productId, source, colorId) => {
        const id = makeLineId(productId, source);
        const { lineItems } = get();
        if (!lineItems.some((l) => l.id === id)) {
          if (source === "single") {
            get().toggleProduct(productId);
          }
        }
        get().setColor(makeLineId(productId, source), colorId);
      },

      setAddress: (partial) =>
        set({ address: { ...get().address, ...partial } }),

      setActiveLineId: (id) => set({ activeLineId: id }),

      setShowcaseColor: (productId, colorId) =>
        set({
          showcaseColors: {
            ...get().showcaseColors,
            [productId]: colorId,
          },
        }),

      toggleWishlist: (productId) => {
        const { wishlistIds } = get();
        set({
          wishlistIds: wishlistIds.includes(productId)
            ? wishlistIds.filter((id) => id !== productId)
            : [...wishlistIds, productId],
        });
      },

      applyPromo: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === "MERCH10") {
          set({ promoCode: normalized, promoDiscountPct: 10 });
          return true;
        }
        set({ promoCode: "", promoDiscountPct: 0 });
        return false;
      },

      clearPromo: () => set({ promoCode: "", promoDiscountPct: 0 }),

      startOrder: (productId) => {
        if (!productId) {
          set({ pendingProductId: null });
          return;
        }
        const { lineItems } = get();
        const hasSingle = lineItems.some(
          (l) => l.productId === productId && l.source === "single"
        );
        if (!hasSingle) {
          get().toggleProduct(productId);
        }
        set({ pendingProductId: productId });
      },

      resetOrder: () => {
        const {
          logoSrc,
          logoFileName,
          logoSource,
          showcaseColors,
          wishlistIds,
        } = get();
        set({
          ...initialState,
          address: { ...DEMO_ADDRESS },
          logoSrc,
          logoFileName,
          logoSource,
          showcaseColors,
          wishlistIds,
        });
      },

      reset: () => set({ ...initialState, address: { ...DEMO_ADDRESS } }),
    }),
    {
      name: "biznessmerch-order",
      storage: createJSONStorage(() => sessionStorage),
      version: 6,
      migrate: (persisted) => {
        const state = persisted as Record<string, unknown>;
        if (state.logoDataUrl && !state.logoSrc) {
          state.logoSrc = state.logoDataUrl;
          state.logoSource = state.logoSource ?? "upload";
          delete state.logoDataUrl;
        }
        if (typeof state.kitQty !== "number") {
          const kitLine = Array.isArray(state.lineItems)
            ? (state.lineItems as LineItem[]).find((l) => l.source === "kit")
            : undefined;
          state.kitQty = kitLine?.quantity ?? 1;
        }
        if (Array.isArray(state.lineItems)) {
          const kitQty = Math.max(1, (state.kitQty as number) || 1);
          state.lineItems = (state.lineItems as LineItem[]).map((l) => ({
            ...l,
            colorId: l.colorId ?? defaultColorId(l.productId),
            size: l.size ?? defaultSize(l.productId),
            quantity:
              l.source === "kit" ? kitQty : Math.max(1, l.quantity || 1),
          }));
        }
        if (!state.showcaseColors) {
          state.showcaseColors = {};
        }
        if (!Array.isArray(state.wishlistIds)) {
          state.wishlistIds = [];
        }
        if (typeof state.promoCode !== "string") {
          state.promoCode = "";
          state.promoDiscountPct = 0;
        }
        return state as never;
      },
      partialize: (state) => ({
        phone: state.phone,
        authenticated: state.authenticated,
        logoSrc: state.logoSrc,
        logoFileName: state.logoFileName,
        logoSource: state.logoSource,
        selectedKit: state.selectedKit,
        kitQty: state.kitQty,
        lineItems: state.lineItems,
        address: state.address,
        activeLineId: state.activeLineId,
        pendingProductId: state.pendingProductId,
        showcaseColors: state.showcaseColors,
        wishlistIds: state.wishlistIds,
        promoCode: state.promoCode,
        promoDiscountPct: state.promoDiscountPct,
      }),
    }
  )
);

export function selectHasLogo(state: OrderState) {
  return Boolean(state.logoSrc);
}
