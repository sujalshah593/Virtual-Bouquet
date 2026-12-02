"use client";

import React from "react";
import { GREENERY_CATEGORIES } from "@/data/greenery";
import { GreeneryCategory } from "@/types/greenery";

interface GreeneryCategoryFilterProps {
  activeCategory: GreeneryCategory;
  onSelectCategory: (category: GreeneryCategory) => void;
}

export function GreeneryCategoryFilter({
  activeCategory,
  onSelectCategory,
}: GreeneryCategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter greenery by category"
    >
      {GREENERY_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E] ${
              isActive
                ? "bg-[#71866E] text-[#FBF8F3] shadow-xs"
                : "border border-[#E6DDD5] bg-[#F5EEE8]/70 text-[#342B2A]/85 hover:border-[#71866E]/60 hover:bg-[#F5EEE8]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
