import { BouquetShapeId } from "@/types/bouquet";
import {
  CANVAS_BOUNDS,
  DEFAULT_HANDLE_POINT,
  expandFlowers,
  expandGreenery,
} from "./assetCatalog";
import { layoutAsymmetrical } from "./layout/asymmetrical";
import { layoutCascading } from "./layout/cascading";
import { layoutCompact } from "./layout/compact";
import { layoutHandTied } from "./layout/handTied";
import { layoutRound } from "./layout/round";
import { layoutWildflower } from "./layout/wildflower";
import {
  BouquetComposition,
  BouquetCompositionInput,
  ShapeLayoutFn,
} from "./types";
import { resolveDepthAndOrder } from "./utils/depth";
import { createSeededRng, hashString } from "./utils/seededRandom";

const SHAPE_LAYOUTS: Record<BouquetShapeId, ShapeLayoutFn> = {
  round: layoutRound,
  "hand-tied": layoutHandTied,
  cascading: layoutCascading,
  compact: layoutCompact,
  wildflower: layoutWildflower,
  asymmetrical: layoutAsymmetrical,
};

/**
 * Generates a deterministic, shape-aware bouquet composition from the user's selections.
 * Identical inputs + seed always produce identical coordinates, scales, rotations, and layers.
 */
export function generateComposition(
  input: BouquetCompositionInput
): BouquetComposition {
  const seed = input.seed ?? 1;
  const expandedFlowers = expandFlowers(input.flowers);
  const expandedGreenery = expandGreenery(input.greenery);
  const handlePoint = { ...DEFAULT_HANDLE_POINT };

  if (expandedFlowers.length === 0 && expandedGreenery.length === 0) {
    return {
      elements: [],
      bounds: { ...CANVAS_BOUNDS },
      shape: input.shape,
      seed,
      handlePoint,
    };
  }

  // Combine user seed with shape id so each shape has a distinct deterministic stream
  const combinedSeed = (seed ^ hashString(input.shape)) >>> 0;
  const rng = createSeededRng(combinedSeed || 1);

  const layoutFn = SHAPE_LAYOUTS[input.shape] ?? layoutRound;
  const drafts = layoutFn({
    flowers: expandedFlowers,
    greenery: expandedGreenery,
    rng,
    handlePoint,
  });

  const elements = resolveDepthAndOrder(drafts, handlePoint);

  return {
    elements,
    bounds: { ...CANVAS_BOUNDS },
    shape: input.shape,
    seed,
    handlePoint,
  };
}
