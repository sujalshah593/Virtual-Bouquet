import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * CASCADING LAYOUT:
 * Full upper floral crown nestled into the wrap, tapering gracefully downward
 * into a waterfall tail of blooms and trailing greenery.
 */
export const layoutCascading: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const cx = 210;

  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower, idx, total) => {
      const isCascadeTail =
        total >= 4 && (idx % 3 === 2 || (flower.spec.role === "filler" && idx % 2 === 1));

      if (isCascadeTail) {
        const t = randomRange(rng, 0.12, 1.0);
        const halfWidth = 64 * (1 - t * 0.65);
        const x = cx + randomRange(rng, -halfWidth, halfWidth);
        const y = 186 + t * 92;
        const rotation =
          (x - cx) * 0.22 + randomRange(rng, -12, 12) + (x < cx ? -8 : 8);
        const scale = 1.0 - t * 0.16;
        const depth = Math.min(0.99, 0.56 + t * 0.4);
        return { x, y, rotation, scale, depth };
      }

      const angle = randomRange(rng, -Math.PI * 0.95, -Math.PI * 0.05);
      const rNorm = Math.sqrt(randomRange(rng, 0.05, 0.95));
      const x = cx + Math.cos(angle) * 102 * rNorm;
      const y = 168 + Math.sin(angle) * 60 * rNorm + flower.spec.heightBias * 10;
      const depth = Math.max(0.08, Math.min(0.75, (y - 92) / 136));
      const rotation = stemAlignedRotation(x, y, handlePoint, 0.65, randomRange(rng, -7, 7));

      return { x, y, rotation, scale: 0.98, depth };
    },
    rng,
    { overlapAllowance: 0.7, minY: 84, maxY: 282 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (sprig, idx, _total, isFrontAccent) => {
      const shouldHang = sprig.spec.trailing ? idx % 2 === 0 : idx % 3 === 1;

      if (shouldHang) {
        const t = randomRange(rng, 0.18, 1.0);
        const side = idx % 2 === 0 ? -1 : 1;
        const x = cx + side * randomRange(rng, 16, 62 * (1 - t * 0.55));
        const y = 192 + t * 84;
        return {
          x,
          y,
          rotation: side * randomRange(rng, 128, 162),
          scale: isFrontAccent ? 0.86 : 0.96,
          depth: isFrontAccent ? 0.88 : 0.22,
        };
      }

      const side = idx % 2 === 0 ? -1 : 1;
      const x = cx + side * randomRange(rng, 60, 114);
      const y = randomRange(rng, 98, 178);
      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 0.95, randomRange(rng, -8, 8)),
        scale: 0.96,
        depth: isFrontAccent ? 0.82 : 0.14,
      };
    },
    placedCircles,
    rng,
    { minY: 84, maxY: 278 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
