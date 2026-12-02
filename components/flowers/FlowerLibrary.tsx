"use client";

import React, { useMemo } from "react";
import { Flower2 } from "lucide-react";
import { FLOWERS } from "@/data/flowers";
import { FlowerCard } from "@/components/flowers/FlowerCard";
import { FlowerSearch } from "@/components/flowers/FlowerSearch";
import { FlowerCategoryFilter } from "@/components/flowers/FlowerCategoryFilter";
import { SelectedFlowersSummary } from "@/components/flowers/SelectedFlowersSummary";
import { MAX_BOUQUET_STEMS, useBouquetStore } from "@/store/useBouquetStore";

export function FlowerLibrary() {
  const activeCategory = useBouquetStore((s) => s.activeCategory);
  const setActiveCategory = useBouquetStore((s) => s.setActiveCategory);
  const searchQuery = useBouquetStore((s) => s.searchQuery);
  const setSearchQuery = useBouquetStore((s) => s.setSearchQuery);

  const filteredFlowers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FLOWERS.filter((flower) => {
      const matchesCategory =
        activeCategory === "All Flowers" ||
        flower.categories.includes(activeCategory);
      const matchesQuery =
        query.length === 0 || flower.name.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory("All Flowers");
    setSearchQuery("");
  };

  return (
    <div className="space-y-5">
      {/* Section Heading */}
      <div>
        <h1 className="font-serif text-2xl font-semibold text-[#342B2A] sm:text-3xl">
          Choose your{" "}
          <span className="italic font-normal text-[#B86F78]">blooms</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#8B7D78]">
          Select from 15 botanical varieties and shades to build your bouquet
          (up to {MAX_BOUQUET_STEMS} stems).
        </p>
      </div>

      {/* Search Input */}
      <FlowerSearch value={searchQuery} onChange={setSearchQuery} />

      {/* Category Filter Pills */}
      <FlowerCategoryFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Selected Flowers Summary */}
      <SelectedFlowersSummary />

      {/* Flower Grid or Empty Search State */}
      {filteredFlowers.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredFlowers.map((flower) => (
            <FlowerCard key={flower.id} flower={flower} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8CDC3] bg-[#F5EEE8]/50 px-6 py-12 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF8F3] text-[#B86F78] border border-[#E6DDD5]">
            <Flower2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 font-serif text-lg font-medium text-[#342B2A]">
            No blooms match your search
          </h2>
          <p className="mt-1 max-w-xs text-xs text-[#8B7D78]">
            Try a different flower name or reset your category filter to browse
            all 15 varieties.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-4 py-1.5 text-xs font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F2DADA]/40"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
