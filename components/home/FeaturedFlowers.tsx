"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FLOWERS } from "@/data/flowers";

export function FeaturedFlowers() {
  return (
    <section id="flowers" className="bg-[#FBF8F3] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71866E]">
              Botanical Collection
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#342B2A] sm:text-4xl">
              Fifteen timeless stems,{" "}
              <span className="italic font-normal text-[#B86F78]">
                curated for every mood.
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#8B7D78]">
              Each bloom in our collection carries its own silhouette, color
              palette, and botanical sentiment.
            </p>
          </div>

          <Link
            href="/create"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-[#D8CDC3] bg-[#F5EEE8] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F2DADA]/40 md:self-auto"
          >
            <span>Open Creation Studio</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {FLOWERS.map((flower) => {
            return (
              <div
                key={flower.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/45 p-5 transition-all hover:border-[#B86F78]/50 hover:bg-[#F5EEE8]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FBF8F3] px-2.5 py-0.5 text-[11px] font-medium text-[#71866E] border border-[#E6DDD5]">
                      {flower.category}
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {flower.colors.map((c) => (
                        <span
                          key={c.id}
                          className="h-2.5 w-2.5 rounded-full border border-[#342B2A]/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="my-5 flex h-28 items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/flowers/${flower.id}.png`}
                      alt={flower.name}
                      className="h-26 w-26 object-contain drop-shadow-[0_6px_12px_rgba(52,43,42,0.1)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="font-serif text-lg font-medium text-[#342B2A]">
                    {flower.name}
                  </h3>
                  <p className="mt-0.5 text-xs italic text-[#8B7D78]">
                    {flower.botanicalName}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#8B7D78]">
                    {flower.meaning}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
