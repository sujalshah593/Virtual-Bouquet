"use client";

import React from "react";
import { FLOWER_CATEGORIES } from "@/data/flowers";
import { FlowerCategory } from "@/types/flower";

interface FlowerCategoryFilterProps {
  activeCategory: FlowerCategory;
  onSelectCategory: (category: FlowerCategory) => void;
}

export function FlowerCategoryFilter({
  activeCategory,
  onSelectCategory,
}: FlowerCategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter flowers by category"
    >
      {FLOWER_CATEGORIES.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] ${
              isActive
                ? "bg-[#342B2A] text-[#FBF8F3] shadow-xs"
                : "border border-[#E6DDD5] bg-[#F5EEE8]/70 text-[#342B2A]/85 hover:border-[#B86F78]/60 hover:bg-[#F5EEE8]"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
