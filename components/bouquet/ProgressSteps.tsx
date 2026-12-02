"use client";

import React from "react";
import { Check, Lock } from "lucide-react";
import { STUDIO_STEPS } from "@/data/flowers";
import { ActiveStudioStep, useBouquetStore } from "@/store/useBouquetStore";

const STEP_ORDER: Record<string, number> = {
  flowers: 1,
  greenery: 2,
  shape: 3,
  card: 4,
  share: 5,
};

export function ProgressSteps() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const currentStep = useBouquetStore((s) => s.currentStep);
  const setCurrentStep = useBouquetStore((s) => s.setCurrentStep);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);

  const activeStep = hasHydrated ? currentStep : "flowers";
  const hasFlowers = (hasHydrated ? selectedFlowers : []).length > 0;
  const activeOrder = STEP_ORDER[activeStep] ?? 1;

  return (
    <nav aria-label="Bouquet creation steps" className="w-full">
      <ol className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {STUDIO_STEPS.map((step) => {
          const isCurrent = step.id === activeStep;
          const isCompleted = step.available && step.number < activeOrder;
          const canNavigate =
            step.available && (step.id === "flowers" || hasFlowers);

          const content = (
            <div
              aria-current={isCurrent ? "step" : undefined}
              aria-disabled={!canNavigate}
              title={
                step.available
                  ? step.description
                  : `${step.label} — coming in a future phase`
              }
              className={`flex flex-col items-center rounded-xl border px-1.5 py-2.5 text-center transition-all sm:px-2 ${
                isCurrent
                  ? "border-[#B86F78] bg-[#F2DADA]/45 text-[#342B2A]"
                  : isCompleted
                    ? "border-[#71866E]/55 bg-[#71866E]/10 text-[#342B2A]"
                    : step.available
                      ? "border-[#E6DDD5] bg-[#F5EEE8]/65 text-[#342B2A]/80"
                      : "border-[#E6DDD5] bg-[#F5EEE8]/45 text-[#8B7D78] opacity-70"
              }`}
            >
              <div className="flex items-center gap-1">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-semibold ${
                    isCurrent
                      ? "bg-[#B86F78] text-[#FBF8F3]"
                      : isCompleted
                        ? "bg-[#71866E] text-[#FBF8F3]"
                        : "bg-[#E6DDD5] text-[#8B7D78]"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    step.number
                  )}
                </span>
                {!step.available && (
                  <Lock
                    className="h-2.5 w-2.5 text-[#8B7D78]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="mt-1.5 w-full truncate text-[10px] font-medium sm:text-xs">
                {step.label}
              </span>
            </div>
          );

          if (canNavigate && !isCurrent) {
            return (
              <li key={step.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setCurrentStep(step.id as ActiveStudioStep)}
                  className="w-full rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
                >
                  {content}
                </button>
              </li>
            );
          }

          return (
            <li key={step.id} className="min-w-0">
              {content}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
