import type { Metadata } from "next";
import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BouquetStudio } from "@/components/bouquet/BouquetStudio";

export const metadata: Metadata = {
  title: "Create Your Bouquet — Petal & Stem",
  description:
    "Compose a custom digital bouquet by selecting hand-illustrated blooms and colorways in the Petal & Stem studio.",
};

export default function CreateBouquetPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F3] text-[#342B2A]">
      <Header />
      <main className="flex-1">
        <BouquetStudio />
      </main>
      <Footer />
    </div>
  );
}
