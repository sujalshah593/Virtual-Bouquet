import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * ASYMMETRICAL LAYOUT:
 * Cohesive asymmetrical bouquet anchored in the wrap collar at (210, 186)
 * with an elevated upper-left crest and a sweeping lower-right wing.
 */
export const layoutAsymmetrical: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower, idx) => {
      // Mix a solid central-collar anchor (60%) with the diagonal crest-to-wing sweep (40%)
      const isSweep = idx % 5 === 1 || idx % 5 === 3;

      let x: number;
      let y: number;
      if (isSweep) {
        const t = randomRange(rng, -1, 1);
        x = 210 + t * 68 + randomRange(rng, -20, 20);
        y = 180 + t * 36 + randomRange(rng, -24, 24) + flower.spec.heightBias * 12;
      } else {
        const angle = randomRange(rng, -Math.PI, Math.PI);
        const r = Math.sqrt(randomRange(rng, 0.05, 0.92));
        x = 208 + Math.cos(angle) * 76 * r;
        y = 188 + Math.sin(angle) * 56 * r + flower.spec.heightBias * 10;
      }

      const depth = Math.max(0.08, Math.min(0.98, (y - 96) / 150));
      const rotation =
        stemAlignedRotation(x, y, handlePoint, 0.68, randomRange(rng, -8, 8)) - 4;

      return { x, y, rotation, scale: 0.98, depth };
    },
    rng,
    { overlapAllowance: 0.7, minY: 90, maxY: 248 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (_sprig, idx, _total, isFrontAccent) => {
      if (isFrontAccent) {
        const side = idx % 2 === 0 ? -1 : 1;
        const x = 210 + side * randomRange(rng, 44, 84);
        const y = randomRange(rng, 198, 232);
        return {
          x,
          y,
          rotation: stemAlignedRotation(x, y, handlePoint, 0.85, randomRange(rng, -6, 8)),
          scale: 0.88,
          depth: 0.88,
        };
      }

      // Balance upper-left crest (40%), upper-right shoulder (25%), and lower-right wing (35%)
      const zone = idx % 3;
      const x =
        zone === 0
          ? randomRange(rng, 114, 178)
          : zone === 1
            ? randomRange(rng, 224, 294)
            : randomRange(rng, 252, 322);
      const y =
        zone === 0
          ? randomRange(rng, 102, 162)
          : zone === 1
            ? randomRange(rng, 108, 164)
            : randomRange(rng, 168, 224);

      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 0.94, randomRange(rng, -8, 8)) - 4,
        scale: 0.94,
        depth: 0.14,
      };
    },
    placedCircles,
    rng,
    { minY: 96, maxY: 234 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
