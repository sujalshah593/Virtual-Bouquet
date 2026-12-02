"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  quantity: number;
  flowerName: string;
  onIncrement: () => void;
  onDecrement: () => void;
  disableIncrement?: boolean;
}

export function QuantityControl({
  quantity,
  flowerName,
  onIncrement,
  onDecrement,
  disableIncrement = false,
}: QuantityControlProps) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[#D8CDC3] bg-[#FBF8F3] p-0.5"
      role="group"
      aria-label={`Quantity controls for ${flowerName}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={quantity <= 0}
        aria-label={`Remove one ${flowerName}`}
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#342B2A] transition-colors hover:bg-[#F2DADA]/60 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span
        className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-[#342B2A]"
        aria-live="polite"
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        disabled={disableIncrement}
        aria-label={`Add one more ${flowerName}`}
        className="flex h-8 w-8 items-center justify-center rounded-full text-[#342B2A] transition-colors hover:bg-[#F2DADA]/60 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
