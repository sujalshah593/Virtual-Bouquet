import { BouquetShapeId } from "@/types/bouquet";
import { GreetingCard } from "@/types/card";
import { SelectedFlowerItem } from "@/types/flower";
import { SelectedGreeneryItem } from "@/types/greenery";

export type WrapColorId = "linen" | "blush" | "sage" | "espresso";

export interface SavedCreation {
  id: string;
  name: string;
  flowers: SelectedFlowerItem[];
  greenery: SelectedGreeneryItem[];
  shape: BouquetShapeId;
  wrapColor: WrapColorId;
  compositionSeed: number;
  greetingCard: GreetingCard;
  cardSkipped: boolean;
  createdAt: string;
  updatedAt: string;
  /** Reserved for future backend integration; undefined for local-only creations. */
  publicShareId?: string;
}

export interface SaveCreationResult {
  ok: boolean;
  creation?: SavedCreation;
  error?: string;
}
