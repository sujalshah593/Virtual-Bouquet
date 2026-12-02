"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { HeroBouquetIllustration } from "@/components/illustrations/HeroBouquetIllustration";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#FBF8F3] pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DDD5] bg-[#F5EEE8] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#71866E]">
              <Sparkles className="h-3.5 w-3.5 text-[#B86F78]" aria-hidden="true" />
              <span>Digital Botanical Studio · Always Free</span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#342B2A] sm:text-5xl lg:text-[3.5rem]">
              Flowers that feel{" "}
              <span className="italic font-normal text-[#B86F78]">like you.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#8B7D78] sm:text-lg">
              Create a beautiful digital bouquet, add a personal message, and
              share a little happiness with someone special.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/create"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#342B2A] px-7 py-3.5 text-sm font-medium text-[#FBF8F3] transition-all hover:bg-[#B86F78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
              >
                <span>Create Your Bouquet</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="#flowers"
                className="inline-flex items-center justify-center rounded-full border border-[#D8CDC3] bg-transparent px-7 py-3.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8]"
              >
                Explore Flowers
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#E6DDD5] pt-6 text-xs text-[#8B7D78]">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#71866E]" />
                <span>15 botanical blooms</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B86F78]" />
                <span>Custom colorways &amp; stems</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#71866E]" />
                <span>100% free keepsakes</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Illustrated Bouquet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <HeroBouquetIllustration className="w-full max-w-[380px] sm:max-w-[430px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
