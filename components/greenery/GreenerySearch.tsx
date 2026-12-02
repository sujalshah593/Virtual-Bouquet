"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface GreenerySearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function GreenerySearch({ value, onChange }: GreenerySearchProps) {
  return (
    <div className="relative">
      <label htmlFor="greenery-search" className="sr-only">
        Search greenery by name
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7D78]"
        aria-hidden="true"
      />
      <input
        id="greenery-search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search foliage (e.g. eucalyptus, fern, olive)..."
        className="w-full rounded-full border border-[#E6DDD5] bg-[#FBF8F3] py-2.5 pl-10 pr-10 text-sm text-[#342B2A] placeholder:text-[#8B7D78]/75 transition-colors focus:border-[#71866E] focus:outline-none focus:ring-2 focus:ring-[#71866E]/20"
      />
      {value.trim().length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear greenery search"
          className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#8B7D78] transition-colors hover:bg-[#F5EEE8] hover:text-[#342B2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
