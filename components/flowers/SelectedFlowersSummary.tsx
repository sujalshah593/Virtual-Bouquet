"use client";

import React, { useState } from "react";
import { RotateCcw, X } from "lucide-react";
import { FLOWERS } from "@/data/flowers";
import { MAX_BOUQUET_STEMS, useBouquetStore } from "@/store/useBouquetStore";

export function SelectedFlowersSummary() {
  const [confirmClear, setConfirmClear] = useState(false);

  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);
  const removeFlower = useBouquetStore((s) => s.removeFlower);
  const clearFlowers = useBouquetStore((s) => s.clearFlowers);

  const items = hasHydrated ? selectedFlowers : [];
  const totalStems = items.reduce((sum, item) => sum + item.quantity, 0);
  const varietyCount = items.length;

  return (
    <div className="rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/75 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B7D78]">
            YOUR FLOWERS
          </span>
          <span className="font-medium text-[#342B2A]">
            Total stems:{" "}
            <strong className="font-semibold text-[#B86F78] tabular-nums">
              {totalStems}
            </strong>
            <span className="text-[#8B7D78]"> / {MAX_BOUQUET_STEMS}</span>
          </span>
          <span className="font-medium text-[#342B2A]">
            Varieties:{" "}
            <strong className="font-semibold text-[#71866E] tabular-nums">
              {varietyCount}
            </strong>
          </span>
        </div>

        {totalStems > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#B86F78]/40 bg-[#FBF8F3] px-2.5 py-1 text-[11px]">
                <span className="text-[#342B2A]">Clear all?</span>
                <button
                  type="button"
                  onClick={() => {
                    clearFlowers();
                    setConfirmClear(false);
                  }}
                  className="font-semibold text-[#B86F78] hover:underline"
                >
                  Confirm
                </button>
                <span className="text-[#D8CDC3]">·</span>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-[#8B7D78] hover:text-[#342B2A]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#8B7D78] transition-colors hover:text-[#B86F78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        )}
      </div>

      {items.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {items.map((item) => {
            const flower = FLOWERS.find((f) => f.id === item.flowerId);
            const color =
              flower?.colors.find((c) => c.id === item.selectedColor) ??
              flower?.colors[0];
            if (!flower || !color) return null;

            return (
              <span
                key={item.flowerId}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD5] bg-[#FBF8F3] py-1 pl-2.5 pr-1.5 text-xs text-[#342B2A]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#342B2A]/15"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                <span>
                  {flower.name} × {item.quantity}{" "}
                  <span className="text-[#8B7D78]">({color.name})</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFlower(item.flowerId)}
                  aria-label={`Remove ${flower.name}`}
                  className="rounded-full p-0.5 text-[#8B7D78] transition-colors hover:bg-[#F2DADA]/60 hover:text-[#342B2A]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            );
          })}
        </div>
      ) : (
        <p className="mt-2 text-xs text-[#8B7D78]">
          No flowers selected yet. Tap <strong>Add</strong> on any bloom below
          to begin composing.
        </p>
      )}
    </div>
  );
}
