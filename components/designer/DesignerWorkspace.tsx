"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import { ItemSwitcher } from "@/components/designer/ItemSwitcher";
import { useOrderStore } from "@/store/order-store";
import type { Placement } from "@/lib/types";

const DesignCanvas = dynamic(
  () =>
    import("@/components/designer/DesignCanvas").then((m) => m.DesignCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[432px] w-full max-w-[360px] items-center justify-center rounded-3xl bg-surface mx-auto">
        <div className="h-8 w-8 animate-pulse rounded-full bg-gold/50" />
      </div>
    ),
  }
);

export function DesignerWorkspace() {
  const lineItems = useOrderStore((s) => s.lineItems);
  const activeLineId = useOrderStore((s) => s.activeLineId);
  const setActiveLineId = useOrderStore((s) => s.setActiveLineId);
  const logoSrc = useOrderStore((s) => s.logoSrc);
  const updatePlacement = useOrderStore((s) => s.updatePlacement);
  const setColor = useOrderStore((s) => s.setColor);

  const active =
    lineItems.find((l) => l.id === activeLineId) ?? lineItems[0] ?? null;

  const onPlacementChange = useCallback(
    (placement: Placement) => {
      if (!active) return;
      updatePlacement(active.id, placement);
    },
    [active, updatePlacement]
  );

  if (!logoSrc || !active) {
    return (
      <p className="text-sm text-muted">
        Select items and upload a logo to start designing.
      </p>
    );
  }

  return (
    <div>
      <ItemSwitcher
        items={lineItems}
        activeId={active.id}
        onSelect={setActiveLineId}
      />
      <DesignCanvas
        key={`${active.id}-${active.colorId}`}
        lineItem={active}
        logoDataUrl={logoSrc}
        onPlacementChange={onPlacementChange}
        onColorChange={(colorId) => setColor(active.id, colorId)}
      />
    </div>
  );
}
