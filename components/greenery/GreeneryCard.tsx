"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Greenery } from "@/types/greenery";
import { GreeneryColorSelector } from "@/components/greenery/GreeneryColorSelector";
import { QuantityControl } from "@/components/flowers/QuantityControl";
import { MAX_GREENERY_STEMS, useBouquetStore } from "@/store/useBouquetStore";

interface GreeneryCardProps {
  greenery: Greenery;
}

export function GreeneryCard({ greenery }: GreeneryCardProps) {
  const [localColorId, setLocalColorId] = useState(greenery.defaultColor);

  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedGreenery = useBouquetStore((s) => s.selectedGreenery);
  const addGreenery = useBouquetStore((s) => s.addGreenery);
  const incrementGreenery = useBouquetStore((s) => s.incrementGreenery);
  const decrementGreenery = useBouquetStore((s) => s.decrementGreenery);
  const updateGreeneryColor = useBouquetStore((s) => s.updateGreeneryColor);

  const items = hasHydrated ? selectedGreenery : [];
  const totalStems = items.reduce((sum, item) => sum + item.quantity, 0);
  const isAtCapacity = totalStems >= MAX_GREENERY_STEMS;

  const currentSelection = items.find(
    (item) => item.greeneryId === greenery.id
  );
  const quantity = currentSelection?.quantity ?? 0;

  const activeColorId = currentSelection?.selectedColor ?? localColorId;
  const activeColor =
    greenery.colors.find((c) => c.id === activeColorId) ?? greenery.colors[0];

  const handleColorChange = (colorId: string) => {
    setLocalColorId(colorId);
    if (currentSelection) {
      updateGreeneryColor(greenery.id, colorId);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all ${
        quantity > 0
          ? "border-[#71866E] bg-[#FBF8F3] ring-1 ring-[#71866E]/20 shadow-[0_6px_20px_rgba(113,134,110,0.08)]"
          : "border-[#E6DDD5] bg-[#FBF8F3] hover:border-[#D3C4B8]"
      }`}
    >
      <div>
        {/* Top Row: Category + Color Swatches */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#F5EEE8] px-2.5 py-0.5 text-[11px] font-medium text-[#71866E]">
              {greenery.category}
            </span>
            {quantity > 0 && (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-[#71866E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#71866E]"
                aria-label="Selected"
              >
                <Check className="h-2.5 w-2.5" aria-hidden="true" />
                In bouquet
              </span>
            )}
          </div>

          <GreeneryColorSelector
            greeneryName={greenery.name}
            colors={greenery.colors}
            selectedColorId={activeColor.id}
            onSelectColor={handleColorChange}
          />
        </div>

        {/* Real Greenery Photo Stage */}
        <div className="my-3 flex h-32 items-center justify-center rounded-xl bg-[#F5EEE8]/65 p-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={greenery.image}
            alt={`${activeColor.name} ${greenery.name}`}
            style={
              activeColor.cssFilter
                ? { filter: activeColor.cssFilter }
                : undefined
            }
            className="h-28 w-28 object-contain drop-shadow-[0_6px_12px_rgba(52,43,42,0.1)] transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Name & Description */}
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg font-medium text-[#342B2A]">
            {greenery.name}
          </h3>
          <span className="text-[11px] text-[#8B7D78] truncate">
            {activeColor.name}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[#8B7D78]">
          {greenery.description}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E6DDD5]/70 pt-3">
        <span className="text-[11px] italic text-[#8B7D78] truncate pr-2">
          {greenery.botanicalName}
        </span>

        {quantity > 0 ? (
          <QuantityControl
            quantity={quantity}
            flowerName={`${activeColor.name} ${greenery.name}`}
            onIncrement={() => incrementGreenery(greenery.id)}
            onDecrement={() => decrementGreenery(greenery.id)}
            disableIncrement={isAtCapacity}
          />
        ) : (
          <button
            type="button"
            disabled={isAtCapacity}
            onClick={() => addGreenery(greenery.id, activeColor.id)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#342B2A] px-3.5 py-2 text-xs font-medium text-[#FBF8F3] transition-colors hover:bg-[#71866E] disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
