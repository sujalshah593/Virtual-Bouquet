"use client";

import React from "react";
import { Flower2, Leaf, PenLine, Send } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Select Your Blooms",
    description:
      "Browse our botanical library of roses, peonies, tulips, and wildflowers. Pick your favorite colorways and stem counts.",
    icon: Flower2,
    status: "Available now",
  },
  {
    number: "02",
    title: "Layer Greenery & Wrap",
    description:
      "Frame your arrangement with eucalyptus, olive branches, and soft linen wrapping paper tied with ribbon.",
    icon: Leaf,
    status: "Coming in Phase 2",
  },
  {
    number: "03",
    title: "Write a Note Card",
    description:
      "Tuck a heartfelt letter into your bouquet with warm editorial typography and a personal signature.",
    icon: PenLine,
    status: "Coming soon",
  },
  {
    number: "04",
    title: "Share the Moment",
    description:
      "Send your digital bouquet as a lasting keepsake link — thoughtful, effortless, and completely free.",
    icon: Send,
    status: "Coming soon",
  },
];

export function HowItWorks() {
  return (
    <section
      id="about"
      className="border-y border-[#E6DDD5] bg-[#F5EEE8]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71866E]">
            The Studio Journey
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#342B2A] sm:text-4xl">
            Composed stem by stem,{" "}
            <span className="italic font-normal text-[#B86F78]">
              at your own pace.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8B7D78]">
            Petal &amp; Stem brings the quiet ritual of visiting a neighborhood
            florist into a calm, distraction-free digital studio.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DDD5] bg-[#FBF8F3] p-6 transition-colors hover:border-[#B86F78]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm italic text-[#8B7D78]">
                      Step {step.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EEE8] text-[#B86F78]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-medium text-[#342B2A]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#8B7D78]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6DDD5]/70">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      step.status === "Available now"
                        ? "bg-[#71866E]/15 text-[#71866E]"
                        : "bg-[#F5EEE8] text-[#8B7D78]"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
