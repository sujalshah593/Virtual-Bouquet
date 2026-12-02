import { BouquetShapeId } from "@/types/bouquet";
import { SelectedFlowerItem } from "@/types/flower";
import { SelectedGreeneryItem } from "@/types/greenery";

export type CompositionLayer =
  | "rear-foliage"
  | "bg-flowers"
  | "main-flowers"
  | "fg-flowers"
  | "fg-foliage";

export type BotanicalRole = "focal" | "medium" | "filler" | "foliage";

export interface BouquetCompositionInput {
  flowers: SelectedFlowerItem[];
  greenery: SelectedGreeneryItem[];
  shape: BouquetShapeId;
  seed?: number;
}

export interface BouquetElement {
  id: string;
  itemId: string;
  type: "flower" | "greenery";
  asset: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  zIndex: number;
  color: string;
  colorId: string;
  cssFilter?: string;
  depth: number;
  layer: CompositionLayer;
  width: number;
  height: number;
  headOffsetY: number;
  radius: number;
  needsStem: boolean;
  stemEndX: number;
  stemEndY: number;
  role: BotanicalRole;
}

export interface BouquetComposition {
  elements: BouquetElement[];
  bounds: {
    width: number;
    height: number;
  };
  shape: BouquetShapeId;
  seed: number;
  handlePoint: {
    x: number;
    y: number;
  };
}

export interface FlowerSpec {
  id: string;
  role: Exclude<BotanicalRole, "foliage">;
  baseScale: number;
  width: number;
  height: number;
  /** Fraction of height from top where the flower head center sits */
  headOffsetY: number;
  radius: number;
  needsStem: boolean;
  /** Preferred vertical bias (-1 = taller/higher, 0 = neutral, +1 = lower) */
  heightBias: number;
}

export interface GreenerySpec {
  id: string;
  baseScale: number;
  width: number;
  height: number;
  radius: number;
  trailing: boolean;
}

export interface ExpandedFlowerRequest {
  key: string;
  flowerId: string;
  asset: string;
  color: string;
  colorId: string;
  cssFilter?: string;
  spec: FlowerSpec;
}

export interface ExpandedGreeneryRequest {
  key: string;
  greeneryId: string;
  asset: string;
  color: string;
  colorId: string;
  cssFilter?: string;
  spec: GreenerySpec;
}

export interface PlacedItemDraft {
  id: string;
  itemId: string;
  type: "flower" | "greenery";
  asset: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
  colorId: string;
  cssFilter?: string;
  depth: number;
  layer: CompositionLayer;
  width: number;
  height: number;
  headOffsetY: number;
  radius: number;
  needsStem: boolean;
  role: BotanicalRole;
}

export interface ShapeLayoutContext {
  flowers: ExpandedFlowerRequest[];
  greenery: ExpandedGreeneryRequest[];
  rng: () => number;
  handlePoint: { x: number; y: number };
}

export type ShapeLayoutFn = (ctx: ShapeLayoutContext) => PlacedItemDraft[];
