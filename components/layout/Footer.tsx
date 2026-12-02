import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E6DDD5] bg-[#F5EEE8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-serif text-xl font-semibold tracking-tight text-[#342B2A]"
            >
              Petal <span className="italic font-normal text-[#B86F78]">&amp;</span> Stem
            </Link>
            <p className="mt-2.5 text-sm leading-relaxed text-[#8B7D78]">
              A quiet digital botanical studio for composing thoughtful bouquets
              and keepsake notes — always free, crafted with care.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[#342B2A]/85">
            <Link href="/" className="hover:text-[#B86F78] transition-colors">
              Home
            </Link>
            <Link href="/create" className="hover:text-[#B86F78] transition-colors">
              Create a Bouquet
            </Link>
            <Link href="/#flowers" className="hover:text-[#B86F78] transition-colors">
              Our Flowers
            </Link>
            <Link href="/#about" className="hover:text-[#B86F78] transition-colors">
              About
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E6DDD5] pt-6 text-xs text-[#8B7D78] sm:flex-row sm:items-center">
          <p>© 2026 Petal &amp; Stem. Crafted for thoughtful gifting.</p>
          <p>Always free · Zero checkout · Purely digital keepsakes</p>
        </div>
      </div>
    </footer>
  );
}
