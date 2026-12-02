"use client";

import React, { useState } from "react";
import { RotateCcw, X } from "lucide-react";
import { GREENERY_ITEMS } from "@/data/greenery";
import { MAX_GREENERY_STEMS, useBouquetStore } from "@/store/useBouquetStore";

export function GreenerySummary() {
  const [confirmClear, setConfirmClear] = useState(false);

  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedGreenery = useBouquetStore((s) => s.selectedGreenery);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);
  const removeGreenery = useBouquetStore((s) => s.removeGreenery);
  const clearGreenery = useBouquetStore((s) => s.clearGreenery);

  const items = hasHydrated ? selectedGreenery : [];
  const flowerItems = hasHydrated ? selectedFlowers : [];
  const totalGreeneryStems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalFlowerStems = flowerItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/75 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B7D78]">
            YOUR GREENERY
          </span>
          <span className="font-medium text-[#342B2A]">
            Total greenery stems:{" "}
            <strong className="font-semibold text-[#71866E] tabular-nums">
              {totalGreeneryStems}
            </strong>
            <span className="text-[#8B7D78]"> / {MAX_GREENERY_STEMS}</span>
          </span>
          <span className="font-medium text-[#342B2A]">
            Greenery varieties:{" "}
            <strong className="font-semibold text-[#71866E] tabular-nums">
              {items.length}
            </strong>
          </span>
          <span className="text-[11px] text-[#8B7D78]">
            ({totalFlowerStems} flower {totalFlowerStems === 1 ? "stem" : "stems"} selected)
          </span>
        </div>

        {totalGreeneryStems > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#71866E]/40 bg-[#FBF8F3] px-2.5 py-1 text-[11px]">
                <span className="text-[#342B2A]">Clear greenery?</span>
                <button
                  type="button"
                  onClick={() => {
                    clearGreenery();
                    setConfirmClear(false);
                  }}
                  className="font-semibold text-[#71866E] hover:underline"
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
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#8B7D78] transition-colors hover:text-[#71866E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E]"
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
            const greenery = GREENERY_ITEMS.find((g) => g.id === item.greeneryId);
            const color =
              greenery?.colors.find((c) => c.id === item.selectedColor) ??
              greenery?.colors[0];
            if (!greenery || !color) return null;

            return (
              <span
                key={item.greeneryId}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD5] bg-[#FBF8F3] py-1 pl-2.5 pr-1.5 text-xs text-[#342B2A]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#342B2A]/15"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                <span>
                  {greenery.name} × {item.quantity}{" "}
                  <span className="text-[#8B7D78]">({color.name})</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeGreenery(item.greeneryId)}
                  aria-label={`Remove ${greenery.name}`}
                  className="rounded-full p-0.5 text-[#8B7D78] transition-colors hover:bg-[#71866E]/15 hover:text-[#342B2A]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            );
          })}
        </div>
      ) : (
        <p className="mt-2 text-xs text-[#8B7D78]">
          Greenery is optional — add foliage stems below to frame your blooms,
          or skip ahead to choose your bouquet shape.
        </p>
      )}
    </div>
  );
}
