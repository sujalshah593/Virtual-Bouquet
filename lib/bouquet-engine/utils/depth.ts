import {
  BouquetElement,
  CompositionLayer,
  PlacedItemDraft,
} from "../types";

const LAYER_ORDER: Record<CompositionLayer, number> = {
  "rear-foliage": 100,
  "bg-flowers": 200,
  "main-flowers": 300,
  "fg-flowers": 400,
  "fg-foliage": 500,
};

/**
 * Assigns deterministic zIndex, subtle depth-based scale modulation,
 * and sorts elements back-to-front for SVG/layered rendering.
 */
export function resolveDepthAndOrder(
  drafts: PlacedItemDraft[],
  handlePoint: { x: number; y: number }
): BouquetElement[] {
  const sorted = [...drafts].sort((a, b) => {
    const layerDiff = LAYER_ORDER[a.layer] - LAYER_ORDER[b.layer];
    if (layerDiff !== 0) return layerDiff;
    if (Math.abs(a.depth - b.depth) > 0.001) return a.depth - b.depth;
    return a.y - b.y;
  });

  const layerCounters: Record<CompositionLayer, number> = {
    "rear-foliage": 0,
    "bg-flowers": 0,
    "main-flowers": 0,
    "fg-flowers": 0,
    "fg-foliage": 0,
  };

  return sorted.map((draft) => {
    const offset = layerCounters[draft.layer]++;
    const zIndex = LAYER_ORDER[draft.layer] + offset;

    // Subtle perspective scaling: rear elements slightly smaller, front slightly fuller
    const depthScale = 0.94 + draft.depth * 0.1;

    return {
      id: draft.id,
      itemId: draft.itemId,
      type: draft.type,
      asset: draft.asset,
      x: Number(draft.x.toFixed(2)),
      y: Number(draft.y.toFixed(2)),
      rotation: Number(draft.rotation.toFixed(2)),
      scale: Number((draft.scale * depthScale).toFixed(3)),
      zIndex,
      color: draft.color,
      colorId: draft.colorId,
      cssFilter: draft.cssFilter,
      depth: Number(draft.depth.toFixed(3)),
      layer: draft.layer,
      width: draft.width,
      height: draft.height,
      headOffsetY: draft.headOffsetY,
      radius: draft.radius,
      needsStem: draft.needsStem,
      stemEndX: handlePoint.x,
      stemEndY: handlePoint.y,
      role: draft.role,
    };
  });
}
