import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * HAND-TIED LAYOUT:
 * Natural gathered spiral bouquet nestled into the wrap with organic height variation,
 * wide focal bloom distribution, and balanced bilateral greenery framing.
 */
export const layoutHandTied: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const cx = 210;
  const cy = 186;

  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower, idx) => {
      const fanAngle = randomRange(rng, -1.28, 1.28);
      // Allow focal blooms to span across the full gathered dome rather than crowding the center
      const radius =
        flower.spec.role === "focal"
          ? randomRange(rng, 16, 98)
          : flower.spec.role === "medium"
            ? randomRange(rng, 28, 106)
            : randomRange(rng, 42, 114);

      const asymX = idx % 2 === 0 ? -4 : 5;
      const x = cx + asymX + Math.sin(fanAngle) * radius * 1.02;
      const y =
        cy -
        Math.cos(fanAngle) * radius * 0.68 +
        flower.spec.heightBias * 14 +
        randomRange(rng, -10, 22);

      const depth = Math.max(0.05, Math.min(0.98, (y - 94) / 154));
      const rotation = stemAlignedRotation(
        x,
        y,
        handlePoint,
        0.78,
        randomRange(rng, -8, 8)
      );

      return { x, y, rotation, scale: 1.0, depth };
    },
    rng,
    { overlapAllowance: 0.82, minY: 92, maxY: 248 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (_sprig, idx, _total, isFrontAccent) => {
      const side = idx % 2 === 0 ? -1 : 1;

      if (isFrontAccent) {
        const x = cx + side * randomRange(rng, 38, 78);
        const y = randomRange(rng, 188, 226);
        return {
          x,
          y,
          rotation: stemAlignedRotation(x, y, handlePoint, 0.88, randomRange(rng, -8, 8)),
          scale: 0.88,
          depth: 0.85,
        };
      }

      // Bilateral framing extending just past the outer flower dome on both sides
      const fanAngle = side * randomRange(rng, 0.32, 1.36);
      const dist = randomRange(rng, 102, 128);
      const x = cx + Math.sin(fanAngle) * dist;
      const y = cy + 4 - Math.cos(fanAngle) * dist * 0.68 + randomRange(rng, -6, 10);

      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 1.02, randomRange(rng, -8, 8)),
        scale: 0.98,
        depth: 0.14,
      };
    },
    placedCircles,
    rng,
    { minY: 72, maxY: 226 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
