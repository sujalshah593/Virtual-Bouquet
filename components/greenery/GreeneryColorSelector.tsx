"use client";

import React from "react";
import { GreeneryColorOption } from "@/types/greenery";

interface GreeneryColorSelectorProps {
  greeneryName: string;
  colors: GreeneryColorOption[];
  selectedColorId: string;
  onSelectColor: (colorId: string) => void;
}

export function GreeneryColorSelector({
  greeneryName,
  colors,
  selectedColorId,
  onSelectColor,
}: GreeneryColorSelectorProps) {
  if (colors.length <= 1) return null;

  return (
    <div
      className="flex items-center gap-1.5"
      role="radiogroup"
      aria-label={`Color options for ${greeneryName}`}
    >
      {colors.map((color) => {
        const isSelected = color.id === selectedColorId;
        return (
          <button
            key={color.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`${greeneryName} in ${color.name}`}
            title={color.name}
            onClick={() => onSelectColor(color.id)}
            className={`h-4 w-4 rounded-full border transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E] ${
              isSelected
                ? "scale-110 border-[#342B2A] ring-2 ring-[#71866E]/35"
                : "border-[#342B2A]/25 hover:scale-105"
            }`}
            style={{ backgroundColor: color.hex }}
          />
        );
      })}
    </div>
  );
}
