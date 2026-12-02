export type BouquetShapeId =
  | "round"
  | "hand-tied"
  | "cascading"
  | "compact"
  | "wildflower"
  | "asymmetrical";

export interface BouquetShape {
  id: BouquetShapeId;
  name: string;
  tagline: string;
  description: string;
}
