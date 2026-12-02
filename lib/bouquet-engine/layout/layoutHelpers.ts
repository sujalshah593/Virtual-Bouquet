import {
  ExpandedFlowerRequest,
  ExpandedGreeneryRequest,
  PlacedItemDraft,
} from "../types";
import { CandidatePoint, PlacedCircle, selectBestCandidate } from "../utils/collision";
import {
  clampToBouquetBounds,
  flowerLayerFromDepth,
  sortFlowersByPlacementPriority,
} from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";

export interface FlowerZoneSampler {
  (
    flower: ExpandedFlowerRequest,
    index: number,
    total: number,
    rng: () => number
  ): CandidatePoint;
}

export interface GreeneryZoneSampler {
  (
    sprig: ExpandedGreeneryRequest,
    index: number,
    total: number,
    isFrontAccent: boolean,
    rng: () => number
  ): CandidatePoint;
}

/**
 * Places flowers using a shape-specific zone sampler and collision-aware selection.
 */
export function placeFlowersWithSampler(
  flowers: ExpandedFlowerRequest[],
  sampler: FlowerZoneSampler,
  rng: () => number,
  options?: {
    candidateCount?: number;
    overlapAllowance?: number;
    minY?: number;
    maxY?: number;
  }
): { drafts: PlacedItemDraft[]; placedCircles: PlacedCircle[] } {
  const ordered = sortFlowersByPlacementPriority(flowers);
  const candidateCount = options?.candidateCount ?? 28;
  const overlapAllowance = options?.overlapAllowance ?? 0.78;
  const minY = options?.minY ?? 50;
  const maxY = options?.maxY ?? 265;

  // Scale blooms proportionally when many stems are selected so they breathe inside the wrap
  const densityScale =
    ordered.length <= 6
      ? 1.0
      : ordered.length <= 11
        ? 0.9
        : ordered.length <= 17
          ? 0.8
          : 0.68;

  const drafts: PlacedItemDraft[] = [];
  const placedCircles: PlacedCircle[] = [];

  ordered.forEach((flower, idx) => {
    const colorKey = `${flower.flowerId}:${flower.colorId}`;
    const effectiveRadius = flower.spec.radius * flower.spec.baseScale * densityScale;
    const candidates: CandidatePoint[] = [];
    for (let c = 0; c < candidateCount; c++) {
      const raw = sampler(flower, idx, ordered.length, rng);
      const clamped = clampToBouquetBounds(raw.x, raw.y, minY, maxY);
      candidates.push({ ...raw, x: clamped.x, y: clamped.y });
    }

    const chosen = selectBestCandidate(
      candidates,
      effectiveRadius,
      flower.spec.role,
      placedCircles,
      overlapAllowance,
      colorKey
    );

    const scaleJitter = randomRange(rng, 0.94, 1.06);
    const finalScale =
      flower.spec.baseScale * chosen.scale * densityScale * scaleJitter;

    placedCircles.push({
      x: chosen.x,
      y: chosen.y,
      radius: flower.spec.radius * finalScale,
      role: flower.spec.role,
      colorKey,
    });

    // Weave depth across blooms so one variety doesn't monopolize fg-flowers and bury others
    const depthWeave = ((idx % 3) - 1) * 0.16;
    const wovenDepth = Math.max(0.05, Math.min(0.98, chosen.depth + depthWeave));

    drafts.push({
      id: `flower-${flower.key}`,
      itemId: flower.flowerId,
      type: "flower",
      asset: flower.asset,
      x: chosen.x,
      y: chosen.y,
      rotation: chosen.rotation,
      scale: finalScale,
      color: flower.color,
      colorId: flower.colorId,
      cssFilter: flower.cssFilter,
      depth: wovenDepth,
      layer: flowerLayerFromDepth(wovenDepth),
      width: flower.spec.width,
      height: flower.spec.height,
      headOffsetY: flower.spec.headOffsetY,
      radius: flower.spec.radius * finalScale,
      needsStem: flower.spec.needsStem,
      role: flower.spec.role,
    });
  });

  return { drafts, placedCircles };
}

/**
 * Places greenery sprigs into rear framing and foreground accent layers.
 */
export function placeGreeneryWithSampler(
  greenery: ExpandedGreeneryRequest[],
  sampler: GreeneryZoneSampler,
  placedCircles: PlacedCircle[],
  rng: () => number,
  options?: {
    candidateCount?: number;
    overlapAllowance?: number;
    frontAccentInterval?: number;
    minY?: number;
    maxY?: number;
  }
): PlacedItemDraft[] {
  const candidateCount = options?.candidateCount ?? 12;
  const overlapAllowance = options?.overlapAllowance ?? 0.56;
  const frontInterval = options?.frontAccentInterval ?? 6;
  const minY = options?.minY ?? 70;
  const maxY = options?.maxY ?? 260;

  const greeneryDensityScale =
    greenery.length <= 6 ? 1.0 : greenery.length <= 12 ? 0.88 : 0.78;

  const drafts: PlacedItemDraft[] = [];
  const greeneryCircles: PlacedCircle[] = [...placedCircles];

  greenery.forEach((sprig, idx) => {
    const isFrontAccent = idx >= 4 && idx % frontInterval === frontInterval - 1;
    const candidates: CandidatePoint[] = [];

    for (let c = 0; c < candidateCount; c++) {
      const raw = sampler(sprig, idx, greenery.length, isFrontAccent, rng);
      const clamped = clampToBouquetBounds(raw.x, raw.y, minY, maxY);
      candidates.push({ ...raw, x: clamped.x, y: clamped.y });
    }

    const chosen = selectBestCandidate(
      candidates,
      sprig.spec.radius * sprig.spec.baseScale * greeneryDensityScale,
      "foliage",
      greeneryCircles,
      overlapAllowance
    );

    const scaleJitter = randomRange(rng, 0.92, 1.04);
    const accentScale = isFrontAccent ? 0.58 : 0.82;
    const finalScale =
      sprig.spec.baseScale *
      chosen.scale *
      greeneryDensityScale *
      scaleJitter *
      accentScale;

    greeneryCircles.push({
      x: chosen.x,
      y: chosen.y,
      radius: sprig.spec.radius * finalScale,
      role: "foliage",
    });

    drafts.push({
      id: `greenery-${sprig.key}`,
      itemId: sprig.greeneryId,
      type: "greenery",
      asset: sprig.asset,
      x: chosen.x,
      y: chosen.y,
      rotation: chosen.rotation,
      scale: finalScale,
      color: sprig.color,
      colorId: sprig.colorId,
      cssFilter: sprig.cssFilter,
      depth: chosen.depth,
      layer: isFrontAccent ? "fg-foliage" : "rear-foliage",
      width: sprig.spec.width,
      height: sprig.spec.height,
      headOffsetY: 0.5,
      radius: sprig.spec.radius * finalScale,
      needsStem: false,
      role: "foliage",
    });
  });

  return drafts;
}
