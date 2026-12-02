"use client";

import React, { Suspense, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download, Flower2, Loader2, Sparkles } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCreationPreview } from "@/components/share/FinalCreationPreview";
import {
  downloadBlob,
  exportCompleteCreationToPng,
} from "@/lib/export/exportCreation";
import { decodeSharePayload } from "@/lib/share/shareCodec";

function SharedBouquetContent() {
  const searchParams = useSearchParams();
  const encoded = searchParams.get("d") ?? "";

  const payload = useMemo(() => decodeSharePayload(encoded), [encoded]);

  const bouquetSvgRef = useRef<SVGSVGElement | null>(null);
  const cardContainerRef = useRef<HTMLDivElement | null>(null);
  const [downloading, setDownloading] = useState(false);

  if (!payload) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:py-24">
        <div className="rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-8 shadow-sm sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2DADA]/45 text-[#B86F78]">
            <Flower2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-[#342B2A] sm:text-3xl">
            This bouquet link couldn&apos;t be opened
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#8B7D78]">
            The link may be incomplete or missing its bouquet details. You can
            always design a fresh digital bouquet in our studio.
          </p>
          <Link
            href="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#342B2A] px-6 py-3 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Create a Bouquet</span>
          </Link>
        </div>
      </div>
    );
  }

  const totalFlowers = payload.flowers.reduce((s, f) => s + f.quantity, 0);
  const totalGreenery = payload.greenery.reduce((s, g) => s + g.quantity, 0);

  const handleDownload = async () => {
    if (downloading || !bouquetSvgRef.current) return;
    setDownloading(true);
    try {
      const cardArtworkSvg = cardContainerRef.current
        ? (cardContainerRef.current.querySelector(
            '[data-card-artwork-wrapper="true"] svg'
          ) as SVGSVGElement | null)
        : null;

      const res = await exportCompleteCreationToPng({
        bouquetSvg: bouquetSvgRef.current,
        cardArtworkSvg: payload.cardSkipped ? null : cardArtworkSvg,
        greetingCard: payload.greetingCard,
        cardSkipped: payload.cardSkipped,
        shapeId: payload.shape,
        wrapColor: payload.wrapColor,
        totalFlowers,
        totalGreenery,
      });
      downloadBlob(res.blob, res.filename);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <FinalCreationPreview
        selectedFlowers={payload.flowers}
        selectedGreenery={payload.greenery}
        selectedShape={payload.shape}
        compositionSeed={payload.compositionSeed}
        wrapColor={payload.wrapColor}
        greetingCard={payload.greetingCard}
        cardSkipped={payload.cardSkipped}
        bouquetSvgRef={bouquetSvgRef}
        cardContainerRef={cardContainerRef}
      />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-5 py-2.5 text-sm font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] disabled:opacity-50 cursor-pointer"
        >
          {downloading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="h-4 w-4 text-[#71866E]" aria-hidden="true" />
          )}
          <span>Save Keepsake PNG</span>
        </button>

        <Link
          href="/create"
          className="inline-flex items-center gap-2 rounded-full bg-[#342B2A] px-6 py-2.5 text-sm font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78]"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Create Your Own Bouquet</span>
        </Link>
      </div>
    </div>
  );
}

export default function SharePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F3]">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[50vh] items-center justify-center text-sm text-[#8B7D78]">
              Opening your bouquet…
            </div>
          }
        >
          <SharedBouquetContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
