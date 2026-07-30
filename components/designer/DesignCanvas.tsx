"use client";

import { useEffect, useRef, useCallback } from "react";
import { Canvas, FabricImage, Rect } from "fabric";
import { getProduct, getProductColor, defaultPlacementFor } from "@/lib/products";
import { coloredMockupDataUrl } from "@/lib/mockup-data-url";
import type { LineItem, Placement } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { ColorSwatches } from "@/components/product/ColorSwatches";

type DesignCanvasProps = {
  lineItem: LineItem;
  logoDataUrl: string;
  onPlacementChange: (placement: Placement) => void;
  onColorChange: (colorId: string) => void;
};

const CANVAS_W = 360;
const CANVAS_H = 432;

export function DesignCanvas({
  lineItem,
  logoDataUrl,
  onPlacementChange,
  onColorChange,
}: DesignCanvasProps) {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<Canvas | null>(null);
  const logoRef = useRef<FabricImage | null>(null);
  const onChangeRef = useRef(onPlacementChange);

  useEffect(() => {
    onChangeRef.current = onPlacementChange;
  }, [onPlacementChange]);

  const emitPlacement = useCallback(() => {
    const canvas = fabricRef.current;
    const logo = logoRef.current;
    if (!canvas || !logo) return;
    const scaleX = ((logo.scaleX ?? 1) * (logo.width ?? 1)) / CANVAS_W;
    onChangeRef.current({
      x: (logo.left ?? 0) / CANVAS_W,
      y: (logo.top ?? 0) / CANVAS_H,
      scale: scaleX,
      rotation: logo.angle ?? 0,
    });
  }, []);

  const constrainLogo = useCallback(() => {
    const logo = logoRef.current;
    const product = getProduct(lineItem.productId);
    if (!logo) return;
    const zone = product.safeZone;
    const zx = zone.left * CANVAS_W;
    const zy = zone.top * CANVAS_H;
    const zw = zone.width * CANVAS_W;
    const zh = zone.height * CANVAS_H;
    const cx = logo.left ?? 0;
    const cy = logo.top ?? 0;
    logo.set({
      left: Math.min(Math.max(cx, zx), zx + zw),
      top: Math.min(Math.max(cy, zy), zy + zh),
    });
    logo.setCoords();
    fabricRef.current?.requestRenderAll();
  }, [lineItem.productId]);

  useEffect(() => {
    if (!canvasElRef.current) return;

    const canvas = new Canvas(canvasElRef.current, {
      width: CANVAS_W,
      height: CANVAS_H,
      backgroundColor: "#F0F0F0",
      selection: false,
      preserveObjectStacking: true,
    });
    fabricRef.current = canvas;

    const onModified = () => {
      constrainLogo();
      emitPlacement();
    };

    canvas.on("object:modified", onModified);
    canvas.on("object:scaling", emitPlacement);
    canvas.on("object:moving", emitPlacement);
    canvas.on("object:rotating", emitPlacement);

    return () => {
      canvas.off("object:modified", onModified);
      canvas.dispose();
      fabricRef.current = null;
      logoRef.current = null;
    };
  }, [constrainLogo, emitPlacement]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas) return;
    const activeCanvas = canvas;

    let cancelled = false;
    const product = getProduct(lineItem.productId);
    const color = getProductColor(lineItem.productId, lineItem.colorId);
    const placement = lineItem.placement;
    const mockupSrc = coloredMockupDataUrl(lineItem.productId, color.hex);

    async function load() {
      activeCanvas.clear();
      activeCanvas.backgroundColor = "#F0F0F0";

      const mockup = await FabricImage.fromURL(mockupSrc, {
        crossOrigin: "anonymous",
      });
      if (cancelled) return;
      mockup.set({
        left: 0,
        top: 0,
        selectable: false,
        evented: false,
        originX: "left",
        originY: "top",
      });
      mockup.scaleToWidth(CANVAS_W);
      mockup.scaleToHeight(CANVAS_H);
      activeCanvas.add(mockup);

      const zone = product.safeZone;
      const guide = new Rect({
        left: zone.left * CANVAS_W,
        top: zone.top * CANVAS_H,
        width: zone.width * CANVAS_W,
        height: zone.height * CANVAS_H,
        fill: "rgba(255, 184, 28, 0.12)",
        stroke: "rgba(255, 61, 0, 0.45)",
        strokeDashArray: [6, 4],
        selectable: false,
        evented: false,
      });
      activeCanvas.add(guide);

      const logo = await FabricImage.fromURL(logoDataUrl, {
        crossOrigin: "anonymous",
      });
      if (cancelled) return;

      const p = placement ?? defaultPlacementFor(lineItem.productId);
      logo.scaleToWidth(Math.max(36, p.scale * CANVAS_W));
      logo.set({
        left: p.x * CANVAS_W,
        top: p.y * CANVAS_H,
        originX: "center",
        originY: "center",
        angle: p.rotation,
        cornerColor: "#FFB81C",
        cornerStrokeColor: "#0A0A0A",
        borderColor: "#FF3D00",
        cornerStyle: "circle",
        transparentCorners: false,
        cornerSize: 12,
      });
      activeCanvas.add(logo);
      activeCanvas.setActiveObject(logo);
      logoRef.current = logo;
      activeCanvas.requestRenderAll();
      emitPlacement();
    }

    load();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- avoid reload loop while dragging
  }, [
    lineItem.id,
    lineItem.productId,
    lineItem.colorId,
    logoDataUrl,
    emitPlacement,
  ]);

  function resetPlacement() {
    const logo = logoRef.current;
    const canvas = fabricRef.current;
    if (!logo || !canvas) return;
    const p = defaultPlacementFor(lineItem.productId);
    logo.scaleToWidth(Math.max(36, p.scale * CANVAS_W));
    logo.set({
      left: p.x * CANVAS_W,
      top: p.y * CANVAS_H,
      angle: p.rotation,
      scaleY: logo.scaleX,
    });
    logo.setCoords();
    canvas.requestRenderAll();
    emitPlacement();
  }

  const product = getProduct(lineItem.productId);
  const color = getProductColor(lineItem.productId, lineItem.colorId);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[360px] flex-col gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
          Color · {color.name}
        </p>
        <ColorSwatches
          colors={product.colors}
          value={lineItem.colorId}
          onChange={onColorChange}
        />
      </div>

      <div className="w-full overflow-x-auto">
        <div className="mx-auto w-fit overflow-hidden rounded-3xl border border-neutral-200 bg-surface shadow-sm">
          <canvas ref={canvasElRef} className="touch-none" />
        </div>
      </div>
      <p className="max-w-sm text-center text-xs text-muted">
        Drag, scale, and rotate your logo within the dashed print zone.
      </p>
      <Button variant="secondary" onClick={resetPlacement}>
        Reset placement
      </Button>
    </div>
  );
}
