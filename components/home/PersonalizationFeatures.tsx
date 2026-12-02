"use client";

import React from "react";
import { Palette, HeartHandshake, Sparkles, Gift } from "lucide-react";

const FEATURES = [
  {
    icon: Palette,
    title: "Curated Botanical Palettes",
    description:
      "Switch between blush cream, dusty rose, buttercream, and French lilac tones to match the mood of your message.",
  },
  {
    icon: Sparkles,
    title: "Live Bouquet Composition",
    description:
      "Watch your bouquet come together in real time with layered blooms, visible stems, and soft linen wrapping.",
  },
  {
    icon: HeartHandshake,
    title: "Meaningful Stem Choices",
    description:
      "Every flower includes its traditional botanical sentiment so you can compose with intention.",
  },
  {
    icon: Gift,
    title: "Always Free to Create",
    description:
      "No carts, no checkouts, and no prices — just a serene space to craft and share digital floral keepsakes.",
  },
];

export function PersonalizationFeatures() {
  return (
    <section className="border-t border-[#E6DDD5] bg-[#F5EEE8]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71866E]">
              Thoughtful Personalization
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#342B2A] sm:text-4xl">
              Designed for small gestures{" "}
              <span className="italic font-normal text-[#B86F78]">
                that linger.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#8B7D78]">
              Whether it is a quiet thank-you, a birthday morning, or a note
              sent across time zones, every detail in Petal &amp; Stem is built
              to feel personal and unhurried.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#E6DDD5] bg-[#FBF8F3] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2DADA]/65 text-[#B86F78]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-medium text-[#342B2A]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8B7D78]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
