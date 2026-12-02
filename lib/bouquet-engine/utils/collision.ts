import { BotanicalRole } from "../types";

export interface PlacedCircle {
  x: number;
  y: number;
  radius: number;
  role: BotanicalRole;
  colorKey?: string;
}

export interface CandidatePoint {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  depth: number;
}

/**
 * Computes an overlap penalty for a candidate flower/greenery against already placed items.
 * Real bouquets allow natural partial overlap (~20-35% of combined radii),
 * while penalizing heavy center-on-center stacking of focal blooms.
 */
export function computeOverlapPenalty(
  candidateX: number,
  candidateY: number,
  candidateRadius: number,
  candidateRole: BotanicalRole,
  placed: readonly PlacedCircle[],
  overlapAllowance = 0.72,
  candidateColorKey?: string
): number {
  let penalty = 0;

  for (const other of placed) {
    const pairAllowance =
      candidateRole === "foliage" || other.role === "foliage"
        ? overlapAllowance * 0.65
        : candidateRole === "filler" || other.role === "filler"
          ? overlapAllowance * 0.78
          : candidateRole === "focal" && other.role === "focal"
            ? overlapAllowance * 1.1
            : overlapAllowance;

    const minDist = (candidateRadius + other.radius) * pairAllowance;
    const dx = candidateX - other.x;
    const dy = candidateY - other.y;
    const distSq = dx * dx + dy * dy;

    if (distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq);
      const overlap = minDist - dist;
      const weight =
        candidateRole === "focal" && other.role === "focal" ? 2.4 : 1.0;
      penalty += overlap * overlap * weight;
    }

    // Repulsion between identical flower+color pairs to prevent solid color blobs
    if (
      candidateColorKey &&
      other.colorKey &&
      candidateColorKey === other.colorKey &&
      candidateRole !== "foliage"
    ) {
      const colorMinDist = (candidateRadius + other.radius) * 1.65;
      if (distSq < colorMinDist * colorMinDist) {
        const dist = Math.sqrt(distSq);
        const colorOverlap = colorMinDist - dist;
        penalty += colorOverlap * colorOverlap * 1.15;
      }
    }
  }

  return penalty;
}

/**
 * Evaluates a list of candidate positions and picks the one with lowest overlap penalty.
 * Falls back gracefully to the best available candidate if all have some overlap.
 */
export function selectBestCandidate<T extends CandidatePoint>(
  candidates: T[],
  radius: number,
  role: BotanicalRole,
  placed: readonly PlacedCircle[],
  overlapAllowance = 0.72,
  candidateColorKey?: string
): T {
  let best = candidates[0];
  let bestPenalty = Infinity;

  for (const candidate of candidates) {
    const penalty = computeOverlapPenalty(
      candidate.x,
      candidate.y,
      radius,
      role,
      placed,
      overlapAllowance,
      candidateColorKey
    );
    if (penalty < bestPenalty) {
      bestPenalty = penalty;
      best = candidate;
      if (penalty === 0) break;
    }
  }

  return best;
}
