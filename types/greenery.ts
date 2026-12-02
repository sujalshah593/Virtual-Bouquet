export type GreeneryCategory =
  | "All Greenery"
  | "Eucalyptus"
  | "Branches"
  | "Ferns"
  | "Delicate Foliage";

export interface GreeneryColorOption {
  id: string;
  name: string;
  hex: string;
  primary: string;
  secondary: string;
  stem: string;
  cssFilter?: string;
}

export interface Greenery {
  id: string;
  name: string;
  botanicalName: string;
  category: Exclude<GreeneryCategory, "All Greenery">;
  categories: Exclude<GreeneryCategory, "All Greenery">[];
  description: string;
  image: string;
  colors: GreeneryColorOption[];
  defaultColor: string;
}

export interface SelectedGreeneryItem {
  greeneryId: string;
  quantity: number;
  selectedColor: string;
}
