"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { FLOWERS } from "@/data/flowers";
import { GREENERY_ITEMS } from "@/data/greenery";
import { DEFAULT_GREETING_CARD } from "@/data/cardTemplates";
import { BouquetShapeId } from "@/types/bouquet";
import { GreetingCard } from "@/types/card";
import {
  SaveCreationResult,
  SavedCreation,
  WrapColorId,
} from "@/types/creation";
import { FlowerCategory, SelectedFlowerItem } from "@/types/flower";
import { GreeneryCategory, SelectedGreeneryItem } from "@/types/greenery";

export const MAX_BOUQUET_STEMS = 24;
export const MAX_GREENERY_STEMS = 16;
export const SAVED_CREATIONS_STORAGE_KEY = "petal-and-stem-saved-creations";

export type ActiveStudioStep =
  | "flowers"
  | "greenery"
  | "shape"
  | "card"
  | "share";
export type { WrapColorId };

interface BouquetState {
  currentStep: ActiveStudioStep;

  selectedFlowers: SelectedFlowerItem[];
  activeCategory: FlowerCategory;
  searchQuery: string;

  selectedGreenery: SelectedGreeneryItem[];
  activeGreeneryCategory: GreeneryCategory;
  greenerySearchQuery: string;

  selectedShape: BouquetShapeId;
  compositionSeed: number;
  wrapColor: WrapColorId;
  greetingCard: GreetingCard;
  cardSkipped: boolean;

  savedCreations: SavedCreation[];
  activeSavedCreationId: string | null;

  hasHydrated: boolean;

  // Legacy/compat field
  cardMessage: string;

  setHasHydrated: (value: boolean) => void;
  setSavedCreations: (creations: SavedCreation[]) => void;
  setCurrentStep: (step: ActiveStudioStep) => void;

  // Flowers actions
  setActiveCategory: (category: FlowerCategory) => void;
  setSearchQuery: (query: string) => void;
  addFlower: (flowerId: string, colorId?: string) => void;
  removeFlower: (flowerId: string) => void;
  incrementFlower: (flowerId: string) => void;
  decrementFlower: (flowerId: string) => void;
  updateFlowerColor: (flowerId: string, colorId: string) => void;
  clearFlowers: () => void;
  clearBouquet: () => void;

  // Greenery actions
  setActiveGreeneryCategory: (category: GreeneryCategory) => void;
  setGreenerySearchQuery: (query: string) => void;
  addGreenery: (greeneryId: string, colorId?: string) => void;
  removeGreenery: (greeneryId: string) => void;
  incrementGreenery: (greeneryId: string) => void;
  decrementGreenery: (greeneryId: string) => void;
  updateGreeneryColor: (greeneryId: string, colorId: string) => void;
  clearGreenery: () => void;

  // Shape & composition actions
  updateBouquetShape: (shapeId: BouquetShapeId) => void;
  shuffleBouquet: () => void;
  setWrapColor: (wrapColor: WrapColorId) => void;

  // Greeting card actions
  updateGreetingCard: (patch: Partial<GreetingCard>) => void;
  resetGreetingCard: () => void;
  setCardSkipped: (skipped: boolean) => void;

  // Save, load & reset creation actions
  saveCurrentCreation: (name?: string) => SaveCreationResult;
  loadSavedCreation: (id: string, targetStep?: ActiveStudioStep) => boolean;
  deleteSavedCreation: (id: string) => { ok: boolean; error?: string };
  startNewCreation: () => void;
}

const getTotalFlowerStems = (items: SelectedFlowerItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

const getTotalGreeneryStems = (items: SelectedGreeneryItem[]) =>
  items.reduce((sum, item) => sum + item.quantity, 0);

const getDefaultColorForFlower = (flowerId: string): string => {
  const flower = FLOWERS.find((f) => f.id === flowerId);
  return flower?.defaultColor ?? flower?.colors[0]?.id ?? "default";
};

const getDefaultColorForGreenery = (greeneryId: string): string => {
  const item = GREENERY_ITEMS.find((g) => g.id === greeneryId);
  return item?.defaultColor ?? item?.colors[0]?.id ?? "default";
};

function createCreationId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `ps_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function readSavedCreationsFromStorage(): SavedCreation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SAVED_CREATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedCreation[]) : [];
  } catch {
    return [];
  }
}

function writeSavedCreationsToStorage(
  creations: SavedCreation[]
): { ok: true } | { ok: false; error: string } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Browser storage is unavailable." };
  }
  try {
    const serialized = JSON.stringify(creations);
    window.localStorage.setItem(SAVED_CREATIONS_STORAGE_KEY, serialized);
    return { ok: true };
  } catch (err) {
    const isQuotaError =
      err instanceof DOMException &&
      (err.name === "QuotaExceededError" ||
        err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
        err.code === 22);
    return {
      ok: false,
      error: isQuotaError
        ? "Browser storage is full. Delete an older saved creation to free up space."
        : "Could not save your creation to browser storage.",
    };
  }
}

export const useBouquetStore = create<BouquetState>()(
  persist(
    (set, get) => ({
      currentStep: "flowers",

      selectedFlowers: [],
      activeCategory: "All Flowers",
      searchQuery: "",

      selectedGreenery: [],
      activeGreeneryCategory: "All Greenery",
      greenerySearchQuery: "",

      selectedShape: "round",
      compositionSeed: 1,
      wrapColor: "linen",
      greetingCard: { ...DEFAULT_GREETING_CARD },
      cardSkipped: false,

      savedCreations: [],
      activeSavedCreationId: null,

      hasHydrated: false,
      cardMessage: "",

      setHasHydrated: (value) => set({ hasHydrated: value }),

      setSavedCreations: (creations) => set({ savedCreations: creations }),

      setCurrentStep: (step) => set({ currentStep: step }),

      setActiveCategory: (category) => set({ activeCategory: category }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      addFlower: (flowerId, colorId) =>
        set((state) => {
          if (getTotalFlowerStems(state.selectedFlowers) >= MAX_BOUQUET_STEMS) {
            return state;
          }
          const resolvedColor = colorId ?? getDefaultColorForFlower(flowerId);
          const existing = state.selectedFlowers.find(
            (item) => item.flowerId === flowerId
          );

          if (existing) {
            return {
              selectedFlowers: state.selectedFlowers.map((item) =>
                item.flowerId === flowerId
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                      selectedColor: resolvedColor,
                    }
                  : item
              ),
            };
          }

          return {
            selectedFlowers: [
              ...state.selectedFlowers,
              {
                flowerId,
                quantity: 1,
                selectedColor: resolvedColor,
              },
            ],
          };
        }),

      removeFlower: (flowerId) =>
        set((state) => ({
          selectedFlowers: state.selectedFlowers.filter(
            (item) => item.flowerId !== flowerId
          ),
        })),

      incrementFlower: (flowerId) =>
        set((state) => {
          if (getTotalFlowerStems(state.selectedFlowers) >= MAX_BOUQUET_STEMS) {
            return state;
          }
          return {
            selectedFlowers: state.selectedFlowers.map((item) =>
              item.flowerId === flowerId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }),

      decrementFlower: (flowerId) =>
        set((state) => ({
          selectedFlowers: state.selectedFlowers
            .map((item) =>
              item.flowerId === flowerId
                ? { ...item, quantity: Math.max(0, item.quantity - 1) }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      updateFlowerColor: (flowerId, colorId) =>
        set((state) => ({
          selectedFlowers: state.selectedFlowers.map((item) =>
            item.flowerId === flowerId
              ? { ...item, selectedColor: colorId }
              : item
          ),
        })),

      clearFlowers: () => set({ selectedFlowers: [] }),

      clearBouquet: () => set({ selectedFlowers: [] }),

      setActiveGreeneryCategory: (category) =>
        set({ activeGreeneryCategory: category }),

      setGreenerySearchQuery: (query) => set({ greenerySearchQuery: query }),

      addGreenery: (greeneryId, colorId) =>
        set((state) => {
          if (
            getTotalGreeneryStems(state.selectedGreenery) >= MAX_GREENERY_STEMS
          ) {
            return state;
          }
          const resolvedColor =
            colorId ?? getDefaultColorForGreenery(greeneryId);
          const existing = state.selectedGreenery.find(
            (item) => item.greeneryId === greeneryId
          );

          if (existing) {
            return {
              selectedGreenery: state.selectedGreenery.map((item) =>
                item.greeneryId === greeneryId
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                      selectedColor: resolvedColor,
                    }
                  : item
              ),
            };
          }

          return {
            selectedGreenery: [
              ...state.selectedGreenery,
              {
                greeneryId,
                quantity: 1,
                selectedColor: resolvedColor,
              },
            ],
          };
        }),

      removeGreenery: (greeneryId) =>
        set((state) => ({
          selectedGreenery: state.selectedGreenery.filter(
            (item) => item.greeneryId !== greeneryId
          ),
        })),

      incrementGreenery: (greeneryId) =>
        set((state) => {
          if (
            getTotalGreeneryStems(state.selectedGreenery) >= MAX_GREENERY_STEMS
          ) {
            return state;
          }
          return {
            selectedGreenery: state.selectedGreenery.map((item) =>
              item.greeneryId === greeneryId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }),

      decrementGreenery: (greeneryId) =>
        set((state) => ({
          selectedGreenery: state.selectedGreenery
            .map((item) =>
              item.greeneryId === greeneryId
                ? { ...item, quantity: Math.max(0, item.quantity - 1) }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      updateGreeneryColor: (greeneryId, colorId) =>
        set((state) => ({
          selectedGreenery: state.selectedGreenery.map((item) =>
            item.greeneryId === greeneryId
              ? { ...item, selectedColor: colorId }
              : item
          ),
        })),

      clearGreenery: () => set({ selectedGreenery: [] }),

      updateBouquetShape: (shapeId) => set({ selectedShape: shapeId }),

      shuffleBouquet: () =>
        set((state) => ({
          compositionSeed: ((state.compositionSeed * 1664525 + 1013904223) >>> 0) || 1,
        })),

      setWrapColor: (wrapColor) => set({ wrapColor }),

      updateGreetingCard: (patch) =>
        set((state) => ({
          greetingCard: {
            ...state.greetingCard,
            ...patch,
          },
          cardSkipped: false,
          cardMessage:
            patch.message !== undefined ? patch.message : state.cardMessage,
        })),

      resetGreetingCard: () =>
        set({
          greetingCard: { ...DEFAULT_GREETING_CARD },
          cardSkipped: false,
          cardMessage: "",
        }),

      setCardSkipped: (skipped) => set({ cardSkipped: skipped }),

      saveCurrentCreation: (name) => {
        const state = get();
        if (state.selectedFlowers.length === 0) {
          return {
            ok: false,
            error: "Add at least one flower before saving your creation.",
          };
        }

        const now = new Date().toISOString();
        const trimmedName = (name ?? "").trim();
        const fallbackName = state.greetingCard.recipientName.trim()
          ? `Bouquet for ${state.greetingCard.recipientName.trim()}`
          : `Bouquet · ${new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}`;

        const newCreation: SavedCreation = {
          id: createCreationId(),
          name: trimmedName || fallbackName,
          flowers: state.selectedFlowers.map((f) => ({ ...f })),
          greenery: state.selectedGreenery.map((g) => ({ ...g })),
          shape: state.selectedShape,
          wrapColor: state.wrapColor,
          compositionSeed: state.compositionSeed,
          greetingCard: { ...state.greetingCard },
          cardSkipped: state.cardSkipped,
          createdAt: now,
          updatedAt: now,
        };

        const existing = readSavedCreationsFromStorage();
        const baseList =
          existing.length > 0 ? existing : state.savedCreations;
        const nextList = [newCreation, ...baseList];

        const writeResult = writeSavedCreationsToStorage(nextList);
        if (!writeResult.ok) {
          return { ok: false, error: writeResult.error };
        }

        set({
          savedCreations: nextList,
          activeSavedCreationId: newCreation.id,
        });

        return { ok: true, creation: newCreation };
      },

      loadSavedCreation: (id, targetStep = "share") => {
        const state = get();
        const list =
          state.savedCreations.length > 0
            ? state.savedCreations
            : readSavedCreationsFromStorage();
        const found = list.find((item) => item.id === id);
        if (!found) return false;

        set({
          selectedFlowers: found.flowers.map((f) => ({ ...f })),
          selectedGreenery: found.greenery.map((g) => ({ ...g })),
          selectedShape: found.shape,
          wrapColor: found.wrapColor,
          compositionSeed: found.compositionSeed,
          greetingCard: { ...found.greetingCard },
          cardSkipped: Boolean(found.cardSkipped),
          cardMessage: found.greetingCard.message ?? "",
          activeSavedCreationId: found.id,
          currentStep: targetStep,
        });
        return true;
      },

      deleteSavedCreation: (id) => {
        const state = get();
        const list =
          state.savedCreations.length > 0
            ? state.savedCreations
            : readSavedCreationsFromStorage();
        const nextList = list.filter((item) => item.id !== id);
        const writeResult = writeSavedCreationsToStorage(nextList);
        if (!writeResult.ok) {
          return { ok: false, error: writeResult.error };
        }
        set({
          savedCreations: nextList,
          activeSavedCreationId:
            state.activeSavedCreationId === id
              ? null
              : state.activeSavedCreationId,
        });
        return { ok: true };
      },

      startNewCreation: () =>
        set({
          currentStep: "flowers",
          selectedFlowers: [],
          activeCategory: "All Flowers",
          searchQuery: "",
          selectedGreenery: [],
          activeGreeneryCategory: "All Greenery",
          greenerySearchQuery: "",
          selectedShape: "round",
          compositionSeed:
            Math.floor(Math.random() * 999999) + 1,
          wrapColor: "linen",
          greetingCard: { ...DEFAULT_GREETING_CARD },
          cardSkipped: false,
          cardMessage: "",
          activeSavedCreationId: null,
        }),
    }),
    {
      name: "petal-and-stem-bouquet",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentStep: state.currentStep,
        selectedFlowers: state.selectedFlowers,
        selectedGreenery: state.selectedGreenery,
        selectedShape: state.selectedShape,
        compositionSeed: state.compositionSeed,
        wrapColor: state.wrapColor,
        greetingCard: state.greetingCard,
        cardSkipped: state.cardSkipped,
        activeSavedCreationId: state.activeSavedCreationId,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const storedCreations = readSavedCreationsFromStorage();
        if (storedCreations.length > 0) {
          state.setSavedCreations(storedCreations);
        }
        state.setHasHydrated(true);
      },
    }
  )
);
