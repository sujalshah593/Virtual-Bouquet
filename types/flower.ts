export type FlowerCategory =
  | "All Flowers"
  | "Romantic"
  | "Classic"
  | "Delicate"
  | "Bold"
  | "Seasonal";

export interface FlowerColorOption {
  id: string;
  name: string;
  hex: string;
  /** Subtle CSS filter to tint the real flower PNG for color variants */
  cssFilter?: string;
}

export interface Flower {
  id: string;
  name: string;
  botanicalName: string;
  category: Exclude<FlowerCategory, "All Flowers">;
  categories: Exclude<FlowerCategory, "All Flowers">[];
  description: string;
  meaning: string;
  image: string;
  colors: FlowerColorOption[];
  defaultColor: string;
}

export interface SelectedFlowerItem {
  flowerId: string;
  quantity: number;
  selectedColor: string;
}

export interface StudioStep {
  id: "flowers" | "greenery" | "shape" | "card" | "share";
  number: number;
  label: string;
  description: string;
  available: boolean;
}
