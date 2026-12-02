"use client";

import React, { useMemo } from "react";
import { Leaf } from "lucide-react";
import { GREENERY_ITEMS } from "@/data/greenery";
import { GreeneryCard } from "@/components/greenery/GreeneryCard";
import { GreenerySearch } from "@/components/greenery/GreenerySearch";
import { GreeneryCategoryFilter } from "@/components/greenery/GreeneryCategoryFilter";
import { GreenerySummary } from "@/components/greenery/GreenerySummary";
import { MAX_GREENERY_STEMS, useBouquetStore } from "@/store/useBouquetStore";

export function GreeneryLibrary() {
  const activeCategory = useBouquetStore((s) => s.activeGreeneryCategory);
  const setActiveCategory = useBouquetStore(
    (s) => s.setActiveGreeneryCategory
  );
  const searchQuery = useBouquetStore((s) => s.greenerySearchQuery);
  const setSearchQuery = useBouquetStore((s) => s.setGreenerySearchQuery);

  const filteredGreenery = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GREENERY_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All Greenery" ||
        item.categories.includes(activeCategory);
      const matchesQuery =
        query.length === 0 || item.name.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory("All Greenery");
    setSearchQuery("");
  };

  return (
    <div className="space-y-5">
      {/* Section Heading */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-[#342B2A] sm:text-3xl">
          Layer with{" "}
          <span className="italic font-normal text-[#71866E]">greenery</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#8B7D78]">
          Add eucalyptus, branches, ferns, or delicate foliage to frame your
          blooms (up to {MAX_GREENERY_STEMS} stems, optional).
        </p>
      </div>

      {/* Search Input */}
      <GreenerySearch value={searchQuery} onChange={setSearchQuery} />

      {/* Category Filter Pills */}
      <GreeneryCategoryFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Greenery Summary */}
      <GreenerySummary />

      {/* Greenery Grid or Empty Search State */}
      {filteredGreenery.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredGreenery.map((greenery) => (
            <GreeneryCard key={greenery.id} greenery={greenery} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8CDC3] bg-[#F5EEE8]/50 px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DDD5] bg-[#FBF8F3] text-[#71866E]">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 font-serif text-lg font-medium text-[#342B2A]">
            No foliage matches your search
          </h2>
          <p className="mt-1 max-w-xs text-xs text-[#8B7D78]">
            Try a different greenery name or reset your category filter to
            browse all 12 varieties.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-4 py-1.5 text-xs font-medium text-[#342B2A] transition-colors hover:border-[#71866E] hover:bg-[#71866E]/10"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
