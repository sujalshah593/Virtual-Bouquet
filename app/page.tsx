import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedFlowers } from "@/components/home/FeaturedFlowers";
import { PersonalizationFeatures } from "@/components/home/PersonalizationFeatures";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F3] text-[#342B2A]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <FeaturedFlowers />
        <PersonalizationFeatures />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
