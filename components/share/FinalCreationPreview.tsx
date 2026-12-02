"use client";

import React, { useMemo } from "react";
import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import { FLOWERS } from "@/data/flowers";
import { GREENERY_ITEMS } from "@/data/greenery";
import { generateComposition, BouquetElement } from "@/lib/bouquet-engine";
import {
  BouquetWrapBackCollar,
  BouquetWrapDefs,
  BouquetWrapFrontAndRibbon,
  WRAP_PALETTES,
} from "@/components/bouquet/BouquetWrap";
import { GreetingCardPreview } from "@/components/card/GreetingCardPreview";
import { InteractiveEnvelopeCard } from "@/components/share/InteractiveEnvelopeCard";
import { BouquetShapeId } from "@/types/bouquet";
import { GreetingCard } from "@/types/card";
import { WrapColorId } from "@/types/creation";
import { SelectedFlowerItem } from "@/types/flower";
import { SelectedGreeneryItem } from "@/types/greenery";

interface FinalCreationPreviewProps {
  selectedFlowers: SelectedFlowerItem[];
  selectedGreenery: SelectedGreeneryItem[];
  selectedShape: BouquetShapeId;
  compositionSeed: number;
  wrapColor: WrapColorId;
  greetingCard: GreetingCard;
  cardSkipped: boolean;
  bouquetSvgRef?: React.RefObject<SVGSVGElement | null>;
  cardContainerRef?: React.RefObject<HTMLDivElement | null>;
  defaultCardOpen?: boolean;
}

export function FinalCreationPreview({
  selectedFlowers,
  selectedGreenery,
  selectedShape,
  compositionSeed,
  wrapColor,
  greetingCard,
  cardSkipped,
  bouquetSvgRef,
  cardContainerRef,
  defaultCardOpen = false,
}: FinalCreationPreviewProps) {
  const wrapPalette = WRAP_PALETTES[wrapColor] ?? WRAP_PALETTES.linen;
  const shapeMeta =
    BOUQUET_SHAPES.find((s) => s.id === selectedShape) ?? BOUQUET_SHAPES[0];

  const composition = useMemo(
    () =>
      generateComposition({
        flowers: selectedFlowers,
        greenery: selectedGreenery,
        shape: selectedShape,
        seed: compositionSeed,
      }),
    [selectedFlowers, selectedGreenery, selectedShape, compositionSeed]
  );

  const totalStems = useMemo(
    () => selectedFlowers.reduce((sum, item) => sum + item.quantity, 0),
    [selectedFlowers]
  );
  const totalGreenery = useMemo(
    () => selectedGreenery.reduce((sum, item) => sum + item.quantity, 0),
    [selectedGreenery]
  );

  const { rearFoliage, flowerElements, frontFoliage } = useMemo(() => {
    const rear: BouquetElement[] = [];
    const blooms: BouquetElement[] = [];
    const front: BouquetElement[] = [];

    for (const el of composition.elements) {
      if (el.layer === "rear-foliage") rear.push(el);
      else if (el.layer === "fg-foliage") front.push(el);
      else blooms.push(el);
    }

    return { rearFoliage: rear, flowerElements: blooms, frontFoliage: front };
  }, [composition.elements]);

  const flowerSummary = useMemo(
    () =>
      selectedFlowers
        .map((item) => {
          const flower = FLOWERS.find((f) => f.id === item.flowerId);
          if (!flower) return null;
          return `${item.quantity}× ${flower.name}`;
        })
        .filter(Boolean)
        .join(", "),
    [selectedFlowers]
  );

  const greenerySummary = useMemo(
    () =>
      selectedGreenery
        .map((item) => {
          const greenery = GREENERY_ITEMS.find((g) => g.id === item.greeneryId);
          if (!greenery) return null;
          return `${item.quantity}× ${greenery.name}`;
        })
        .filter(Boolean)
        .join(", "),
    [selectedGreenery]
  );

  const renderStaticElement = (el: BouquetElement) => (
    <g
      key={el.id}
      transform={`translate(${el.x}, ${el.y}) rotate(${el.rotation}) scale(${el.scale})`}
    >
      <image
        href={el.asset}
        x={-el.width / 2}
        y={-el.height * el.headOffsetY}
        width={el.width}
        height={el.height}
        preserveAspectRatio="xMidYMid meet"
        style={el.cssFilter ? { filter: el.cssFilter } : undefined}
      />
    </g>
  );

  const recipientName = greetingCard.recipientName.trim();
  const senderName = greetingCard.senderName.trim();

  return (
    <section
      aria-label="Final creation presentation"
      className="relative overflow-hidden rounded-3xl border border-[#E6DDD5] bg-[#FBF8F3] p-5 shadow-[0_18px_48px_rgba(52,43,42,0.06)] sm:p-8 lg:p-10"
    >
      {/* Subtle inner stationery border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-2xl border border-[#EFE6DC] sm:inset-4"
      />

      {/* Editorial Header */}
      <div className="relative z-10 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8B7D78]">
          Petal &amp; Stem · Digital Keepsake
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-[#342B2A] sm:text-3xl">
          {!cardSkipped && recipientName ? (
            <>
              Arranged for{" "}
              <span className="italic font-normal text-[#B86F78]">
                {recipientName}
              </span>
            </>
          ) : (
            <>
              Your{" "}
              <span className="italic font-normal text-[#B86F78]">
                {shapeMeta.name}
              </span>{" "}
              Bouquet
            </>
          )}
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-px w-16 bg-[#E6DDD5]"
        />
      </div>

      {/* Main Cohesive Composition: Bouquet on top, Interactive Envelope & Card below */}
      <div className="relative z-10 mt-6 flex flex-col items-center gap-6">
        {/* Bouquet Stage */}
        <div className="relative flex w-full max-w-[560px] items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#F5EEE8] blur-3xl"
          />
          <svg
            ref={bouquetSvgRef}
            viewBox={`0 -24 ${composition.bounds.width} ${composition.bounds.height + 24}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-10 h-auto w-full max-w-[540px]"
            role="img"
            aria-label={`Completed ${shapeMeta.name} bouquet with ${totalStems} flowers and ${totalGreenery} greenery stems`}
          >
            <BouquetWrapDefs palette={wrapPalette} />
            <BouquetWrapBackCollar />

            {totalGreenery === 0 && (
              <g opacity="0.82" clipPath="url(#bouquet-blooms-clip)">
                <g transform="translate(116, 174) rotate(-42) scale(0.9)">
                  <image
                    href="/greenery/eucalyptus.png"
                    x="-52"
                    y="-48"
                    width="104"
                    height="96"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </g>
                <g transform="translate(304, 174) rotate(42) scale(0.9)">
                  <image
                    href="/greenery/eucalyptus.png"
                    x="-52"
                    y="-48"
                    width="104"
                    height="96"
                    preserveAspectRatio="xMidYMid meet"
                  />
                </g>
              </g>
            )}

            <g clipPath="url(#bouquet-blooms-clip)">
              {flowerElements
                .filter((el) => el.needsStem && (totalStems <= 10 || el.y < 185))
                .map((el) => {
                  const startX = el.x;
                  const startY = el.y + 10;
                  const endX = el.stemEndX + (el.x - el.stemEndX) * 0.04;
                  const endY = Math.min(el.stemEndY, 248);
                  const bow = (el.x - el.stemEndX) * 0.28;
                  const ctrlX = (startX + endX) / 2 + bow;
                  const ctrlY = (startY + endY) / 2;

                  return (
                    <path
                      key={`stem-${el.id}`}
                      d={`M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`}
                      stroke="#5A7057"
                      strokeWidth={Math.max(1.4, 1.8 * el.scale)}
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.42"
                    />
                  );
                })}
            </g>

            <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
              {rearFoliage.map(renderStaticElement)}
            </g>
            <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
              {flowerElements.map(renderStaticElement)}
            </g>
            <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
              {frontFoliage.map(renderStaticElement)}
            </g>

            <BouquetWrapFrontAndRibbon palette={wrapPalette} />
          </svg>
        </div>

        {/* Interactive Envelope & Greeting Card at bottom of bouquet */}
        {!cardSkipped && (
          <div className="w-full pt-2">
            <InteractiveEnvelopeCard
              card={greetingCard}
              defaultOpen={defaultCardOpen}
            />
            {/* Offscreen card artwork reference so PNG exports work even when envelope is closed */}
            {cardContainerRef && (
              <div
                ref={cardContainerRef}
                aria-hidden="true"
                className="pointer-events-none fixed -left-[9999px] -top-[9999px] w-[344px] opacity-0"
              >
                <GreetingCardPreview card={greetingCard} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Creation Details Footer */}
      <div className="relative z-10 mt-8 border-t border-[#E6DDD5] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#8B7D78]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#E6DDD5] bg-[#F5EEE8] px-3 py-1 font-medium text-[#342B2A]">
              {shapeMeta.name} Silhouette
            </span>
            <span className="rounded-full border border-[#E6DDD5] bg-[#F5EEE8] px-3 py-1 font-medium text-[#342B2A]">
              {wrapPalette.label} · {wrapPalette.ribbonName}
            </span>
            <span className="rounded-full border border-[#E6DDD5] bg-[#F5EEE8] px-3 py-1 font-medium text-[#71866E] tabular-nums">
              {totalStems} {totalStems === 1 ? "bloom" : "blooms"}
              {totalGreenery > 0 ? ` · ${totalGreenery} foliage` : ""}
            </span>
          </div>

          {!cardSkipped && senderName && (
            <span className="font-serif italic text-sm text-[#342B2A]">
              From {senderName}
            </span>
          )}
        </div>

        {(flowerSummary || greenerySummary) && (
          <p className="mt-3 text-xs leading-relaxed text-[#8B7D78]">
            {flowerSummary && (
              <span>
                <strong className="font-medium text-[#342B2A]">Blooms:</strong>{" "}
                {flowerSummary}
              </span>
            )}
            {flowerSummary && greenerySummary && " · "}
            {greenerySummary && (
              <span>
                <strong className="font-medium text-[#342B2A]">
                  Foliage:
                </strong>{" "}
                {greenerySummary}
              </span>
            )}
          </p>
        )}
      </div>
    </section>
  );
}
