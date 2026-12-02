"use client";

import React from "react";
import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import { BouquetShapeCard } from "@/components/shapes/BouquetShapeCard";
import { useBouquetStore } from "@/store/useBouquetStore";

export function BouquetShapeSelector() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedShape = useBouquetStore((s) => s.selectedShape);
  const updateBouquetShape = useBouquetStore((s) => s.updateBouquetShape);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);
  const selectedGreenery = useBouquetStore((s) => s.selectedGreenery);

  const activeShape = hasHydrated ? selectedShape : "round";
  const totalFlowerStems = (hasHydrated ? selectedFlowers : []).reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const totalGreeneryStems = (hasHydrated ? selectedGreenery : []).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const activeShapeMeta =
    BOUQUET_SHAPES.find((s) => s.id === activeShape) ?? BOUQUET_SHAPES[0];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-[#342B2A] sm:text-3xl">
          Choose your{" "}
          <span className="italic font-normal text-[#B86F78]">silhouette</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#8B7D78]">
          Pick a bouquet shape to set the overall structure and movement of your
          arrangement.
        </p>
      </div>

      {/* Current Bouquet Context Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/75 px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B7D78]">
            SELECTED SHAPE
          </span>
          <strong className="font-serif text-sm font-medium text-[#342B2A]">
            {activeShapeMeta.name}
          </strong>
        </div>
        <span className="text-[#8B7D78]">
          {totalFlowerStems} {totalFlowerStems === 1 ? "flower" : "flowers"} ·{" "}
          {totalGreeneryStems} greenery
        </span>
      </div>

      {/* 6 Shape Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {BOUQUET_SHAPES.map((shape) => (
          <BouquetShapeCard
            key={shape.id}
            shape={shape}
            isSelected={activeShape === shape.id}
            onSelect={() => updateBouquetShape(shape.id)}
          />
        ))}
      </div>
    </div>
  );
}
