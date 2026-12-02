import { CompositionLayer, ExpandedFlowerRequest } from "../types";

/**
 * Clamps a point within the safe bouquet canvas so blooms never clip off-screen.
 */
export function clampToBouquetBounds(
  x: number,
  y: number,
  minY = 48,
  maxY = 265
): { x: number; y: number } {
  return {
    x: Math.max(54, Math.min(366, x)),
    y: Math.max(minY, Math.min(maxY, y)),
  };
}

/**
 * Computes natural outward stem rotation pointing away from the bouquet handle.
 */
export function stemAlignedRotation(
  x: number,
  y: number,
  handlePoint: { x: number; y: number },
  factor = 0.72,
  jitter = 0
): number {
  const dx = x - handlePoint.x;
  const dy = Math.max(60, handlePoint.y - y);
  const angleDeg = (Math.atan2(dx, dy) * 180) / Math.PI;
  return angleDeg * factor + jitter;
}

/**
 * Interleaves flowers by variety+color across focal and medium roles first,
 * then tucks delicate fillers into remaining gaps so identical colors never clump.
 */
export function sortFlowersByPlacementPriority(
  flowers: ExpandedFlowerRequest[]
): ExpandedFlowerRequest[] {
  const mainBlooms = flowers.filter((f) => f.spec.role !== "filler");
  const fillers = flowers.filter((f) => f.spec.role === "filler");

  const interleave = (group: ExpandedFlowerRequest[]) => {
    const buckets = new Map<string, ExpandedFlowerRequest[]>();
    for (const item of group) {
      const key = `${item.flowerId}:${item.colorId}`;
      const list = buckets.get(key);
      if (list) list.push(item);
      else buckets.set(key, [item]);
    }
    // Order queues so focal varieties lead, alternating with medium varieties
    const queues = Array.from(buckets.values()).sort((a, b) => {
      const rA = a[0].spec.role === "focal" ? 0 : 1;
      const rB = b[0].spec.role === "focal" ? 0 : 1;
      return rA - rB;
    });

    const out: ExpandedFlowerRequest[] = [];
    let remaining = group.length;
    while (remaining > 0) {
      for (const q of queues) {
        const next = q.shift();
        if (next) {
          out.push(next);
          remaining--;
        }
      }
    }
    return out;
  };

  return [...interleave(mainBlooms), ...interleave(fillers)];
}

/**
 * Maps normalized depth [0..1] to the appropriate flower rendering layer.
 */
export function flowerLayerFromDepth(depth: number): CompositionLayer {
  if (depth < 0.34) return "bg-flowers";
  if (depth < 0.72) return "main-flowers";
  return "fg-flowers";
}
