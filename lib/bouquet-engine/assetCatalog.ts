import { FLOWERS } from "@/data/flowers";
import { GREENERY_ITEMS } from "@/data/greenery";
import {
  ExpandedFlowerRequest,
  ExpandedGreeneryRequest,
  FlowerSpec,
  GreenerySpec,
} from "./types";
import { SelectedFlowerItem } from "@/types/flower";
import { SelectedGreeneryItem } from "@/types/greenery";

export const CANVAS_BOUNDS = {
  width: 420,
  height: 470,
} as const;

export const DEFAULT_HANDLE_POINT = {
  x: 210,
  y: 338,
} as const;

export const FLOWER_SPECS: Record<string, FlowerSpec> = {
  // True PNG aspect ratios + measured flower-head center fractions (headOffsetY)
  "garden-rose": {
    id: "garden-rose",
    role: "focal",
    baseScale: 1.0,
    width: 96,
    height: 135,
    headOffsetY: 0.24,
    radius: 30,
    needsStem: false,
    heightBias: 0,
  },
  peony: {
    id: "peony",
    role: "focal",
    baseScale: 1.0,
    width: 72,
    height: 71,
    headOffsetY: 0.48,
    radius: 30,
    needsStem: true,
    heightBias: 0.05,
  },
  hydrangea: {
    id: "hydrangea",
    role: "focal",
    baseScale: 1.02,
    width: 74,
    height: 79,
    headOffsetY: 0.46,
    radius: 31,
    needsStem: true,
    heightBias: -0.08,
  },
  sunflower: {
    id: "sunflower",
    role: "focal",
    baseScale: 0.98,
    width: 98,
    height: 135,
    headOffsetY: 0.27,
    radius: 29,
    needsStem: false,
    heightBias: -0.15,
  },
  lily: {
    id: "lily",
    role: "focal",
    baseScale: 0.98,
    width: 76,
    height: 147,
    headOffsetY: 0.28,
    radius: 28,
    needsStem: false,
    heightBias: -0.2,
  },
  tulip: {
    id: "tulip",
    role: "medium",
    baseScale: 0.94,
    width: 48,
    height: 145,
    headOffsetY: 0.15,
    radius: 22,
    needsStem: false,
    heightBias: -0.12,
  },
  carnation: {
    id: "carnation",
    role: "medium",
    baseScale: 0.94,
    width: 58,
    height: 138,
    headOffsetY: 0.16,
    radius: 23,
    needsStem: false,
    heightBias: 0.04,
  },
  ranunculus: {
    id: "ranunculus",
    role: "medium",
    baseScale: 0.92,
    width: 64,
    height: 62,
    headOffsetY: 0.44,
    radius: 23,
    needsStem: true,
    heightBias: 0.08,
  },
  anemone: {
    id: "anemone",
    role: "medium",
    baseScale: 0.94,
    width: 82,
    height: 39,
    headOffsetY: 0.42,
    radius: 23,
    needsStem: true,
    heightBias: 0.04,
  },
  chrysanthemum: {
    id: "chrysanthemum",
    role: "medium",
    baseScale: 0.94,
    width: 66,
    height: 65,
    headOffsetY: 0.5,
    radius: 24,
    needsStem: true,
    heightBias: 0.08,
  },
  daisy: {
    id: "daisy",
    role: "medium",
    baseScale: 0.92,
    width: 64,
    height: 63,
    headOffsetY: 0.5,
    radius: 23,
    needsStem: true,
    heightBias: 0.08,
  },
  orchid: {
    id: "orchid",
    role: "medium",
    baseScale: 0.94,
    width: 88,
    height: 64,
    headOffsetY: 0.5,
    radius: 25,
    needsStem: true,
    heightBias: -0.08,
  },
  lavender: {
    id: "lavender",
    role: "filler",
    baseScale: 0.92,
    width: 42,
    height: 144,
    headOffsetY: 0.34,
    radius: 17,
    needsStem: false,
    heightBias: -0.45,
  },
  "babys-breath": {
    id: "babys-breath",
    role: "filler",
    baseScale: 0.9,
    width: 78,
    height: 65,
    headOffsetY: 0.5,
    radius: 19,
    needsStem: true,
    heightBias: -0.18,
  },
  "sweet-pea": {
    id: "sweet-pea",
    role: "filler",
    baseScale: 0.88,
    width: 60,
    height: 70,
    headOffsetY: 0.5,
    radius: 19,
    needsStem: true,
    heightBias: -0.14,
  },
};

const DEFAULT_FLOWER_SPEC: FlowerSpec = {
  id: "default",
  role: "medium",
  baseScale: 0.92,
  width: 68,
  height: 68,
  headOffsetY: 0.5,
  radius: 24,
  needsStem: true,
  heightBias: 0,
};

export const GREENERY_SPECS: Record<string, GreenerySpec> = {
  eucalyptus: {
    id: "eucalyptus",
    baseScale: 1.18,
    width: 116,
    height: 116,
    radius: 26,
    trailing: true,
  },
  "silver-dollar-eucalyptus": {
    id: "silver-dollar-eucalyptus",
    baseScale: 1.1,
    width: 108,
    height: 108,
    radius: 25,
    trailing: false,
  },
  "italian-ruscus": {
    id: "italian-ruscus",
    baseScale: 1.2,
    width: 118,
    height: 118,
    radius: 26,
    trailing: true,
  },
  "olive-branch": {
    id: "olive-branch",
    baseScale: 1.18,
    width: 118,
    height: 118,
    radius: 25,
    trailing: true,
  },
  fern: {
    id: "fern",
    baseScale: 1.16,
    width: 116,
    height: 116,
    radius: 25,
    trailing: true,
  },
  "leatherleaf-fern": {
    id: "leatherleaf-fern",
    baseScale: 1.16,
    width: 116,
    height: 116,
    radius: 26,
    trailing: false,
  },
  "babys-breath-foliage": {
    id: "babys-breath-foliage",
    baseScale: 1.08,
    width: 110,
    height: 110,
    radius: 22,
    trailing: false,
  },
  "dusty-miller": {
    id: "dusty-miller",
    baseScale: 1.12,
    width: 112,
    height: 112,
    radius: 25,
    trailing: false,
  },
  "salal-leaves": {
    id: "salal-leaves",
    baseScale: 1.12,
    width: 112,
    height: 112,
    radius: 26,
    trailing: false,
  },
  ivy: {
    id: "ivy",
    baseScale: 1.12,
    width: 110,
    height: 110,
    radius: 24,
    trailing: true,
  },
  myrtle: {
    id: "myrtle",
    baseScale: 1.14,
    width: 114,
    height: 114,
    radius: 24,
    trailing: true,
  },
  "wax-flower": {
    id: "wax-flower",
    baseScale: 1.08,
    width: 108,
    height: 108,
    radius: 22,
    trailing: false,
  },
};

const DEFAULT_GREENERY_SPEC: GreenerySpec = {
  id: "default",
  baseScale: 1.12,
  width: 112,
  height: 112,
  radius: 25,
  trailing: false,
};

export function expandFlowers(
  items: SelectedFlowerItem[]
): ExpandedFlowerRequest[] {
  const expanded: ExpandedFlowerRequest[] = [];
  for (const item of items) {
    const flower = FLOWERS.find((f) => f.id === item.flowerId);
    if (!flower) continue;
    const color =
      flower.colors.find((c) => c.id === item.selectedColor) ?? flower.colors[0];
    if (!color) continue;
    const spec = FLOWER_SPECS[flower.id] ?? DEFAULT_FLOWER_SPEC;
    for (let i = 0; i < item.quantity; i++) {
      expanded.push({
        key: `${flower.id}-${color.id}-${i}`,
        flowerId: flower.id,
        asset: flower.image,
        color: color.hex,
        colorId: color.id,
        cssFilter: color.cssFilter,
        spec,
      });
    }
  }
  return expanded;
}

export function expandGreenery(
  items: SelectedGreeneryItem[]
): ExpandedGreeneryRequest[] {
  const expanded: ExpandedGreeneryRequest[] = [];
  for (const item of items) {
    const greenery = GREENERY_ITEMS.find((g) => g.id === item.greeneryId);
    if (!greenery) continue;
    const color =
      greenery.colors.find((c) => c.id === item.selectedColor) ??
      greenery.colors[0];
    if (!color) continue;
    const spec = GREENERY_SPECS[greenery.id] ?? DEFAULT_GREENERY_SPEC;
    for (let i = 0; i < item.quantity; i++) {
      expanded.push({
        key: `${greenery.id}-${color.id}-${i}`,
        greeneryId: greenery.id,
        asset: greenery.image,
        color: color.hex,
        colorId: color.id,
        cssFilter: color.cssFilter,
        spec,
      });
    }
  }
  return expanded;
}
