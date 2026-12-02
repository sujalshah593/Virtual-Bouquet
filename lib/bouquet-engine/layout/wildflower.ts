import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * WILDFLOWER LAYOUT:
 * Loose, airy meadow arrangement with varied heights, tall spires,
 * expressive rotations, and natural outward foliage extension.
 */
export const layoutWildflower: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const cx = 210;
  const cy = 174;

  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower) => {
      const spreadX = flower.spec.role === "filler" ? 122 : 104;
      const x = cx + randomRange(rng, -spreadX, spreadX);

      const baseHeight =
        flower.spec.role === "filler"
          ? randomRange(rng, 78, 182)
          : flower.spec.role === "focal"
            ? randomRange(rng, 144, 224)
            : randomRange(rng, 108, 220);

      const y = baseHeight + flower.spec.heightBias * 12;
      const depth = Math.max(0.06, Math.min(0.98, (y - 76) / 168));
      const rotation = stemAlignedRotation(
        x,
        y,
        handlePoint,
        0.92,
        randomRange(rng, -16, 16)
      );

      return {
        x,
        y,
        rotation,
        scale: randomRange(rng, 0.92, 1.03),
        depth,
      };
    },
    rng,
    { overlapAllowance: 0.74, minY: 74, maxY: 248 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (_sprig, idx, _total, isFrontAccent) => {
      if (isFrontAccent) {
        const side = idx % 2 === 0 ? -1 : 1;
        const x = cx + side * randomRange(rng, 44, 96);
        const y = randomRange(rng, 168, 224);
        return {
          x,
          y,
          rotation: stemAlignedRotation(x, y, handlePoint, 1.0, randomRange(rng, -14, 14)),
          scale: 0.9,
          depth: 0.86,
        };
      }

      const angle = randomRange(rng, -Math.PI * 1.06, 0.06);
      const x = cx + Math.cos(angle) * randomRange(rng, 98, 132);
      const y = cy + Math.sin(angle) * randomRange(rng, 76, 94);

      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 1.1, randomRange(rng, -14, 14)),
        scale: 1.02,
        depth: 0.14,
      };
    },
    placedCircles,
    rng,
    { minY: 74, maxY: 234 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
