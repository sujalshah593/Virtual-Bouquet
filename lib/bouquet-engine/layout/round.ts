import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * ROUND LAYOUT:
 * Classic symmetrical dome nestled into the wrap collar around (210, 180).
 */
export const layoutRound: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const cx = 210;
  const cy = 186;

  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower, idx, total) => {
      const goldenAngle = idx * 2.399963 + randomRange(rng, -0.32, 0.32);
      let rNorm: number;
      if (flower.spec.role === "focal") {
        rNorm = Math.sqrt(randomRange(rng, 0.04, 0.72));
      } else if (flower.spec.role === "medium") {
        rNorm = Math.sqrt(randomRange(rng, 0.24, 0.92));
      } else {
        rNorm = Math.sqrt(randomRange(rng, 0.35, 1.0));
      }

      const rx = 104;
      const ry = 74;
      const x = cx + Math.cos(goldenAngle) * rx * rNorm;
      const y =
        cy +
        Math.sin(goldenAngle) * ry * rNorm +
        flower.spec.heightBias * 14 -
        (total > 12 ? 2 : 0);

      const depth = Math.max(0.08, Math.min(0.98, (y - 98) / 148));
      const rotation = stemAlignedRotation(x, y, handlePoint, 0.62, randomRange(rng, -6, 6));

      return { x, y, rotation, scale: 1.0, depth };
    },
    rng,
    { overlapAllowance: 0.82, minY: 94, maxY: 248 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (_sprig, idx, total, isFrontAccent) => {
      if (isFrontAccent) {
        const side = idx % 2 === 0 ? -1 : 1;
        const x = cx + side * randomRange(rng, 44, 88);
        const y = randomRange(rng, 186, 224);
        return {
          x,
          y,
          rotation: stemAlignedRotation(x, y, handlePoint, 0.85, side * 8),
          scale: 0.92,
          depth: 0.86,
        };
      }

      const span = Math.PI * 1.15;
      const start = -Math.PI * 1.075;
      const t = total > 1 ? idx / (total - 1) : 0.5;
      const angle = start + t * span + randomRange(rng, -0.18, 0.18);
      const x = cx + Math.cos(angle) * randomRange(rng, 98, 118);
      const y = cy + 6 + Math.sin(angle) * randomRange(rng, 70, 86);

      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 0.98, randomRange(rng, -8, 8)),
        scale: 1.0,
        depth: 0.15,
      };
    },
    placedCircles,
    rng,
    { minY: 84, maxY: 232 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
