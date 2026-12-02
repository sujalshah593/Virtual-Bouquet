"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Create a Bouquet", href: "/create" },
  { label: "Our Flowers", href: "/#flowers" },
  { label: "About", href: "/#about" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD5]/80 bg-[#FBF8F3]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EEE8] border border-[#E6DDD5] transition-colors group-hover:bg-[#F2DADA]/60">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M16 27V12"
                stroke="#71866E"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M16 21C12 19 9.5 21 9 23.5C11.5 24.5 14 23.5 16 21Z"
                fill="#71866E"
              />
              <path
                d="M16 14C12.5 13 11 9.5 13 7C14.8 6 17.2 6 19 7C21 9.5 19.5 13 16 14Z"
                fill="#B86F78"
              />
              <circle cx="16" cy="9.8" r="2.2" fill="#F2DADA" />
            </svg>
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-[#342B2A]">
            Petal <span className="italic font-normal text-[#B86F78]">&amp;</span> Stem
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/create")
                  ? pathname === "/create"
                  : false;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#B86F78] ${
                  isActive ? "text-[#B86F78]" : "text-[#342B2A]/85"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/create"
            className="inline-flex items-center justify-center rounded-full bg-[#342B2A] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] transition-all hover:bg-[#B86F78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F3]"
          >
            Start Creating
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full p-2 text-[#342B2A] hover:bg-[#F5EEE8] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78]"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6DDD5] bg-[#FBF8F3] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#342B2A] hover:bg-[#F5EEE8] hover:text-[#B86F78]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/create"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#342B2A] px-5 py-2.5 text-sm font-medium text-[#FBF8F3] hover:bg-[#B86F78]"
            >
              Start Creating
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
