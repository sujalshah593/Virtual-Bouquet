import { ShapeLayoutFn } from "../types";
import { stemAlignedRotation } from "../utils/positioning";
import { randomRange } from "../utils/seededRandom";
import { placeFlowersWithSampler, placeGreeneryWithSampler } from "./layoutHelpers";

/**
 * COMPACT LAYOUT:
 * Tight, closely nestled posy silhouette with smaller gaps and minimal foliage extension.
 */
export const layoutCompact: ShapeLayoutFn = ({ flowers, greenery, rng, handlePoint }) => {
  const cx = 210;
  const cy = 192;

  const { drafts: flowerDrafts, placedCircles } = placeFlowersWithSampler(
    flowers,
    (flower, idx) => {
      const goldenAngle = idx * 2.399963 + randomRange(rng, -0.25, 0.25);
      const rNorm = Math.sqrt(randomRange(rng, 0.02, 0.95));
      const rx = 82;
      const ry = 60;

      const x = cx + Math.cos(goldenAngle) * rx * rNorm;
      const y = cy + Math.sin(goldenAngle) * ry * rNorm + flower.spec.heightBias * 8;
      const depth = Math.max(0.1, Math.min(0.98, (y - 118) / 128));
      const rotation = stemAlignedRotation(x, y, handlePoint, 0.45, randomRange(rng, -4, 4));

      return { x, y, rotation, scale: 0.92, depth };
    },
    rng,
    { overlapAllowance: 0.66, minY: 112, maxY: 244 }
  );

  const greeneryDrafts = placeGreeneryWithSampler(
    greenery,
    (_sprig, idx, total, isFrontAccent) => {
      if (isFrontAccent) {
        const side = idx % 2 === 0 ? -1 : 1;
        const x = cx + side * randomRange(rng, 38, 66);
        const y = randomRange(rng, 198, 228);
        return {
          x,
          y,
          rotation: stemAlignedRotation(x, y, handlePoint, 0.72, 0),
          scale: 0.8,
          depth: 0.86,
        };
      }

      const span = Math.PI * 1.1;
      const start = -Math.PI * 1.05;
      const t = total > 1 ? idx / (total - 1) : 0.5;
      const angle = start + t * span + randomRange(rng, -0.15, 0.15);
      const x = cx + Math.cos(angle) * randomRange(rng, 78, 92);
      const y = cy + 6 + Math.sin(angle) * randomRange(rng, 58, 70);

      return {
        x,
        y,
        rotation: stemAlignedRotation(x, y, handlePoint, 0.82, randomRange(rng, -6, 6)),
        scale: 0.84,
        depth: 0.16,
      };
    },
    placedCircles,
    rng,
    { minY: 104, maxY: 232 }
  );

  return [...flowerDrafts, ...greeneryDrafts];
};
