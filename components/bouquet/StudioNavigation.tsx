"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, SkipForward } from "lucide-react";
import { useBouquetStore } from "@/store/useBouquetStore";

export function StudioNavigation() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const currentStep = useBouquetStore((s) => s.currentStep);
  const setCurrentStep = useBouquetStore((s) => s.setCurrentStep);
  const setCardSkipped = useBouquetStore((s) => s.setCardSkipped);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);

  const activeStep = hasHydrated ? currentStep : "flowers";
  const flowerItems = hasHydrated ? selectedFlowers : [];

  const totalFlowerStems = flowerItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleContinue = () => {
    if (activeStep === "flowers") {
      setCurrentStep("greenery");
    } else if (activeStep === "greenery") {
      setCurrentStep("shape");
    } else if (activeStep === "shape") {
      setCurrentStep("card");
    } else {
      setCardSkipped(false);
      setCurrentStep("share");
    }
  };

  const handleBack = () => {
    if (activeStep === "share") {
      setCurrentStep("card");
    } else if (activeStep === "card") {
      setCurrentStep("shape");
    } else if (activeStep === "shape") {
      setCurrentStep("greenery");
    } else {
      setCurrentStep("flowers");
    }
  };

  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DDD5] pt-5">
      {activeStep === "flowers" ? (
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </Link>
      ) : (
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>
      )}

      <div className="flex flex-wrap items-center gap-2.5">
        {activeStep === "greenery" && (
          <button
            type="button"
            onClick={() => setCurrentStep("shape")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CDC3] bg-[#F5EEE8]/75 px-4 py-2.5 text-xs font-medium text-[#342B2A] transition-colors hover:border-[#71866E] hover:bg-[#F5EEE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E]"
          >
            <span>Skip Greenery</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
        {activeStep === "card" && (
          <button
            type="button"
            onClick={() => {
              setCardSkipped(true);
              setCurrentStep("share");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CDC3] bg-[#F5EEE8]/75 px-4 py-2.5 text-xs font-medium text-[#342B2A] transition-colors hover:border-[#71866E] hover:bg-[#F5EEE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#71866E]"
          >
            <span>Skip Card</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          disabled={activeStep === "flowers" && totalFlowerStems === 0}
          onClick={handleContinue}
          className="inline-flex items-center gap-2 rounded-full bg-[#342B2A] px-6 py-2.5 text-sm font-medium text-[#FBF8F3] transition-all hover:bg-[#B86F78] disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
        >
          <span>{activeStep === "card" ? "Review & Share" : "Continue"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
