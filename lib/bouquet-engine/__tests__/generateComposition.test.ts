import test from "node:test";
import assert from "node:assert/strict";
import { generateComposition } from "../generateComposition";
import type { BouquetShapeId } from "@/types/bouquet";
import type { SelectedFlowerItem } from "@/types/flower";
import type { SelectedGreeneryItem } from "@/types/greenery";

const SAMPLE_FLOWERS: SelectedFlowerItem[] = [
  { flowerId: "garden-rose", quantity: 3, selectedColor: "red" },
  { flowerId: "peony", quantity: 2, selectedColor: "petal-pink" },
  { flowerId: "tulip", quantity: 3, selectedColor: "yellow" },
  { flowerId: "lavender", quantity: 2, selectedColor: "deep-violet" },
  { flowerId: "babys-breath", quantity: 2, selectedColor: "blush-mist" },
];

const SAMPLE_GREENERY: SelectedGreeneryItem[] = [
  { greeneryId: "eucalyptus", quantity: 3, selectedColor: "sage-blue" },
  { greeneryId: "italian-ruscus", quantity: 2, selectedColor: "forest-gloss" },
  { greeneryId: "fern", quantity: 2, selectedColor: "woodland-green" },
];

const ALL_SHAPES: BouquetShapeId[] = [
  "round",
  "hand-tied",
  "cascading",
  "compact",
  "wildflower",
  "asymmetrical",
];

test("returns empty elements for empty bouquet", () => {
  const result = generateComposition({
    flowers: [],
    greenery: [],
    shape: "round",
    seed: 1,
  });

  assert.equal(result.elements.length, 0);
  assert.equal(result.bounds.width, 420);
  assert.equal(result.bounds.height, 470);
  assert.equal(result.shape, "round");
});

test("is deterministic for identical input and seed", () => {
  const first = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "hand-tied",
    seed: 42,
  });
  const second = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "hand-tied",
    seed: 42,
  });

  assert.deepEqual(first, second);
});

test("changing seed shuffles coordinates while preserving selections", () => {
  const a = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "round",
    seed: 1,
  });
  const b = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "round",
    seed: 99,
  });

  assert.equal(a.elements.length, b.elements.length);
  assert.deepEqual(
    a.elements.map((e) => e.id).sort(),
    b.elements.map((e) => e.id).sort()
  );
  const moved = a.elements.some((el) => {
    const match = b.elements.find((other) => other.id === el.id);
    return match && (match.x !== el.x || match.y !== el.y);
  });
  assert.equal(moved, true);
});

test("all six bouquet shapes produce distinct arrangements", () => {
  const compositions = ALL_SHAPES.map((shape) =>
    generateComposition({
      flowers: SAMPLE_FLOWERS,
      greenery: SAMPLE_GREENERY,
      shape,
      seed: 7,
    })
  );

  const signatures = new Set(
    compositions.map((c) =>
      c.elements.map((e) => `${e.id}:${e.x},${e.y}`).join("|")
    )
  );
  assert.equal(signatures.size, ALL_SHAPES.length);
});

test("compact has tighter spread than wildflower and cascading extends lower", () => {
  const compact = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "compact",
    seed: 12,
  });
  const wildflower = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "wildflower",
    seed: 12,
  });
  const cascading = generateComposition({
    flowers: SAMPLE_FLOWERS,
    greenery: SAMPLE_GREENERY,
    shape: "cascading",
    seed: 12,
  });

  const xSpread = (els: typeof compact.elements) => {
    const xs = els.map((e) => e.x);
    return Math.max(...xs) - Math.min(...xs);
  };
  const maxY = (els: typeof compact.elements) => Math.max(...els.map((e) => e.y));

  assert.ok(xSpread(compact.elements) < xSpread(wildflower.elements));
  assert.ok(maxY(cascading.elements) > maxY(compact.elements));
});

test("reflects flower quantity, color, and greenery changes", () => {
  const base = generateComposition({
    flowers: [{ flowerId: "garden-rose", quantity: 2, selectedColor: "blush" }],
    greenery: [{ greeneryId: "eucalyptus", quantity: 1, selectedColor: "sage-blue" }],
    shape: "round",
    seed: 5,
  });

  assert.equal(base.elements.filter((e) => e.type === "flower").length, 2);
  assert.equal(base.elements.filter((e) => e.type === "greenery").length, 1);
  assert.ok(base.elements.every((e) => e.itemId !== "garden-rose" || e.colorId === "blush"));

  const updated = generateComposition({
    flowers: [{ flowerId: "garden-rose", quantity: 4, selectedColor: "red" }],
    greenery: [
      { greeneryId: "eucalyptus", quantity: 3, selectedColor: "frosted-mint" },
    ],
    shape: "round",
    seed: 5,
  });

  assert.equal(updated.elements.filter((e) => e.type === "flower").length, 4);
  assert.equal(updated.elements.filter((e) => e.type === "greenery").length, 3);
  assert.ok(
    updated.elements.every((e) => e.itemId !== "garden-rose" || e.colorId === "red")
  );
});

test("handles large 30-stem bouquet within bounds and fast performance", () => {
  const largeFlowers: SelectedFlowerItem[] = [
    { flowerId: "garden-rose", quantity: 6, selectedColor: "blush" },
    { flowerId: "peony", quantity: 5, selectedColor: "petal-pink" },
    { flowerId: "hydrangea", quantity: 4, selectedColor: "lavender-mist" },
    { flowerId: "tulip", quantity: 5, selectedColor: "pink" },
    { flowerId: "ranunculus", quantity: 5, selectedColor: "apricot-gold" },
    { flowerId: "lavender", quantity: 5, selectedColor: "deep-violet" },
  ];
  const largeGreenery: SelectedGreeneryItem[] = [
    { greeneryId: "eucalyptus", quantity: 5, selectedColor: "sage-blue" },
    { greeneryId: "italian-ruscus", quantity: 4, selectedColor: "forest-gloss" },
    { greeneryId: "fern", quantity: 3, selectedColor: "woodland-green" },
  ];

  const start = performance.now();
  const result = generateComposition({
    flowers: largeFlowers,
    greenery: largeGreenery,
    shape: "wildflower",
    seed: 101,
  });
  const elapsedMs = performance.now() - start;

  assert.equal(result.elements.length, 42);
  assert.ok(elapsedMs < 150, `Expected <150ms, got ${elapsedMs.toFixed(2)}ms`);

  for (const el of result.elements) {
    assert.ok(Number.isFinite(el.x) && el.x >= 0 && el.x <= 420);
    assert.ok(Number.isFinite(el.y) && el.y >= 0 && el.y <= 470);
    assert.ok(Number.isFinite(el.scale) && el.scale > 0);
  }
});
