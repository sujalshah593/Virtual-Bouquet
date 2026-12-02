import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="bg-[#FBF8F3] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E6DDD5] bg-[#F5EEE8] px-6 py-14 text-center sm:px-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71866E]">
            Begin Your Arrangement
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#342B2A] sm:text-4xl">
            Ready to gather a{" "}
            <span className="italic font-normal text-[#B86F78]">
              bouquet of your own?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#8B7D78]">
            Step into the studio, pick your favorite blooms, and watch your
            digital bouquet come to life stem by stem.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/create"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#342B2A] px-8 py-3.5 text-sm font-medium text-[#FBF8F3] transition-all hover:bg-[#B86F78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EEE8]"
            >
              <span>Create Your Bouquet</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
