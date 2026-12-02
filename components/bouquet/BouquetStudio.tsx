"use client";

import React from "react";
import { BouquetPreview } from "@/components/bouquet/BouquetPreview";
import { ProgressSteps } from "@/components/bouquet/ProgressSteps";
import { FlowerLibrary } from "@/components/flowers/FlowerLibrary";
import { GreeneryLibrary } from "@/components/greenery/GreeneryLibrary";
import { BouquetShapeSelector } from "@/components/shapes/BouquetShapeSelector";
import { GreetingCardDesigner } from "@/components/card/GreetingCardDesigner";
import { ShareCreationView } from "@/components/share/ShareCreationView";
import { StudioNavigation } from "@/components/bouquet/StudioNavigation";
import { useBouquetStore } from "@/store/useBouquetStore";

export function BouquetStudio() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const currentStep = useBouquetStore((s) => s.currentStep);
  const activeStep = hasHydrated ? currentStep : "flowers";

  if (activeStep === "share") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <ShareCreationView />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* LEFT SIDE — LIVE BOUQUET PREVIEW (first on mobile, sticky left on desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <BouquetPreview />
        </div>

        {/* RIGHT SIDE — CREATION CONTROLS */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-5 sm:p-7">
            <ProgressSteps />
            <div className="mt-7">
              {activeStep === "flowers" && <FlowerLibrary />}
              {activeStep === "greenery" && <GreeneryLibrary />}
              {activeStep === "shape" && <BouquetShapeSelector />}
              {activeStep === "card" && <GreetingCardDesigner />}
            </div>
            <StudioNavigation />
          </div>
        </div>
      </div>
    </div>
  );
}
