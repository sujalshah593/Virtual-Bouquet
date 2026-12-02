"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { BouquetShape } from "@/types/bouquet";
import { BouquetShapeIllustration } from "@/components/shapes/BouquetShapeIllustration";

interface BouquetShapeCardProps {
  shape: BouquetShape;
  isSelected: boolean;
  onSelect: () => void;
}

export function BouquetShapeCard({
  shape,
  isSelected,
  onSelect,
}: BouquetShapeCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileTap={{ scale: 0.99 }}
      aria-pressed={isSelected}
      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] ${
        isSelected
          ? "border-[#B86F78] bg-[#FBF8F3] ring-1 ring-[#B86F78]/25 shadow-[0_6px_20px_rgba(184,111,120,0.1)]"
          : "border-[#E6DDD5] bg-[#FBF8F3] hover:border-[#D3C4B8]"
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#F5EEE8] px-2.5 py-0.5 text-[11px] font-medium text-[#8B7D78]">
            {shape.tagline}
          </span>
          {isSelected && (
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#B86F78] text-[#FBF8F3]">
              <Check className="h-3 w-3" aria-hidden="true" />
            </span>
          )}
        </div>

        <div className="my-3 flex h-28 items-center justify-center rounded-xl bg-[#F5EEE8]/70 p-2">
          <BouquetShapeIllustration
            shapeId={shape.id}
            active={isSelected}
            className="h-24 w-24 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="font-serif text-lg font-medium text-[#342B2A]">
          {shape.name}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#8B7D78]">
          {shape.description}
        </p>
      </div>
    </motion.button>
  );
}
