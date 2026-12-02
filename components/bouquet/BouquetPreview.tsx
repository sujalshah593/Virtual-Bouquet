"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shuffle } from "lucide-react";
import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import { generateComposition, BouquetElement } from "@/lib/bouquet-engine";
import { useBouquetStore } from "@/store/useBouquetStore";
import { BouquetShapeId } from "@/types/bouquet";
import {
  BouquetWrapBackCollar,
  BouquetWrapDefs,
  BouquetWrapFrontAndRibbon,
  WRAP_OPTIONS,
  WRAP_PALETTES,
} from "@/components/bouquet/BouquetWrap";

export function BouquetPreview() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const selectedFlowers = useBouquetStore((s) => s.selectedFlowers);
  const selectedGreenery = useBouquetStore((s) => s.selectedGreenery);
  const selectedShape = useBouquetStore((s) => s.selectedShape);
  const compositionSeed = useBouquetStore((s) => s.compositionSeed);
  const wrapColor = useBouquetStore((s) => s.wrapColor);
  const shuffleBouquet = useBouquetStore((s) => s.shuffleBouquet);
  const setWrapColor = useBouquetStore((s) => s.setWrapColor);
  const [showDebug, setShowDebug] = useState(false);
  const isDev = process.env.NODE_ENV === "development";

  const activeItems = useMemo(
    () => (hasHydrated ? selectedFlowers : []),
    [hasHydrated, selectedFlowers]
  );

  const activeGreeneryItems = useMemo(
    () => (hasHydrated ? selectedGreenery : []),
    [hasHydrated, selectedGreenery]
  );

  const activeShapeId: BouquetShapeId = hasHydrated ? selectedShape : "round";
  const activeSeed = hasHydrated ? compositionSeed : 1;
  const activeWrap = hasHydrated ? wrapColor : "linen";
  const wrapPalette = WRAP_PALETTES[activeWrap] ?? WRAP_PALETTES.linen;

  const activeShapeMeta =
    BOUQUET_SHAPES.find((s) => s.id === activeShapeId) ?? BOUQUET_SHAPES[0];

  const composition = useMemo(
    () =>
      generateComposition({
        flowers: activeItems,
        greenery: activeGreeneryItems,
        shape: activeShapeId,
        seed: activeSeed,
      }),
    [activeItems, activeGreeneryItems, activeShapeId, activeSeed]
  );

  const totalStems = useMemo(
    () => activeItems.reduce((sum, item) => sum + item.quantity, 0),
    [activeItems]
  );
  const totalGreenery = useMemo(
    () => activeGreeneryItems.reduce((sum, item) => sum + item.quantity, 0),
    [activeGreeneryItems]
  );
  const varietyCount = activeItems.length;
  const isEmpty = totalStems === 0 && totalGreenery === 0;

  // Group elements into back greenery, flowers, and front greenery while preserving zIndex order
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

  const renderElement = (el: BouquetElement) => (
    <motion.g
      key={el.id}
      initial={{ opacity: 0, scale: 0.78 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: el.x,
        y: el.y,
        rotate: el.rotation,
      }}
      exit={{ opacity: 0, scale: 0.78 }}
      transition={{ duration: 0.34, ease: "easeOut" }}
      style={{ originX: "0px", originY: "0px" }}
    >
      <g transform={`scale(${el.scale})`}>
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
    </motion.g>
  );

  return (
    <section
      aria-label="Live bouquet preview"
      className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E6DDD5] bg-[#F5EEE8] p-4 sm:p-6 min-h-[480px] lg:min-h-[620px]"
    >
      {/* Top Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B7D78]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B86F78]" />
          YOUR CREATION
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {totalStems > 0 && (
            <span className="rounded-full border border-[#E6DDD5] bg-[#FBF8F3] px-3 py-1 text-xs font-medium text-[#342B2A] tabular-nums">
              {totalStems} {totalStems === 1 ? "stem" : "stems"}
              {totalGreenery > 0 ? ` · ${totalGreenery} foliage` : ""} ·{" "}
              {varietyCount} {varietyCount === 1 ? "variety" : "varieties"}
            </span>
          )}
          <span className="rounded-full border border-[#E6DDD5] bg-[#FBF8F3]/85 px-2.5 py-1 text-[11px] font-medium text-[#71866E]">
            {activeShapeMeta.name}
          </span>
          {!isEmpty && (
            <button
              type="button"
              onClick={shuffleBouquet}
              title="Shuffle bouquet arrangement"
              aria-label="Shuffle bouquet arrangement"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD5] bg-[#FBF8F3] px-2.5 py-1 text-[11px] font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:text-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/30 cursor-pointer"
            >
              <Shuffle className="h-3 w-3" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
          )}
          {isDev && !isEmpty && (
            <button
              type="button"
              onClick={() => setShowDebug((v) => !v)}
              className={`rounded-full border px-2 py-1 text-[10px] font-mono transition-colors cursor-pointer ${
                showDebug
                  ? "border-[#B86F78] bg-[#B86F78]/15 text-[#B86F78]"
                  : "border-[#E6DDD5] bg-[#FBF8F3] text-[#8B7D78]"
              }`}
            >
              Debug
            </button>
          )}
        </div>
      </div>

      {/* Center Stage */}
      <div className="relative my-auto flex flex-1 items-center justify-center py-2">
        <div
          className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FBF8F3]/80 blur-3xl"
          aria-hidden="true"
        />

        {isEmpty ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 flex max-w-xs flex-col items-center text-center"
          >
            <svg
              viewBox="0 0 200 220"
              className="h-44 w-44 text-[#8B7D78]/45"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M54 96 L100 72 L146 96 L120 182 L80 182 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="#FBF8F3"
                fillOpacity="0.55"
              />
              <path
                d="M100 84 V44 M100 68 C88 60, 82 63, 80 70 C87 73, 94 71, 100 68 Z M100 58 C112 50, 118 53, 120 60 C113 63, 106 61, 100 58 Z"
                stroke="#71866E"
                strokeWidth="1.4"
                strokeOpacity="0.6"
                strokeLinecap="round"
              />
              <circle
                cx="100"
                cy="38"
                r="8"
                stroke="#B86F78"
                strokeWidth="1.4"
                strokeOpacity="0.55"
                strokeDasharray="3 3"
              />
            </svg>
            <h2 className="mt-2 font-serif text-xl font-medium text-[#342B2A]">
              Your bouquet is waiting
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#8B7D78]">
              Select flowers on the right to see your stems, foliage, and linen
              wrapping come together here.
            </p>
          </motion.div>
        ) : (
          /* Composed Bouquet Stage */
          <div className="relative z-10 w-full max-w-[440px]">
            <svg
              viewBox={`0 -24 ${composition.bounds.width} ${composition.bounds.height + 24}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
              role="img"
              aria-label={`Live ${activeShapeMeta.name} bouquet preview containing ${totalStems} flowers and ${totalGreenery} greenery stems`}
            >
              <BouquetWrapDefs palette={wrapPalette} />

              {/* Layer 0: Ground shadow & Rear Pleated Collar */}
              <BouquetWrapBackCollar />

              {/* Layer 1: Subtle default eucalyptus framing when user hasn't added custom greenery */}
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

              {/* Layer 2: Curved Converging Stems for bloom-only flowers */}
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

              {/* Layer 3: Rear Foliage */}
              <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
                <AnimatePresence>{rearFoliage.map(renderElement)}</AnimatePresence>
              </g>

              {/* Layer 4-6: Background, Main & Foreground Flower Heads (sorted by zIndex) */}
              <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
                <AnimatePresence>
                  {flowerElements.map(renderElement)}
                </AnimatePresence>
              </g>

              {/* Layer 7: Foreground Accent Greenery */}
              <g clipPath="url(#bouquet-blooms-clip)" filter="url(#soft-shadow)">
                <AnimatePresence>
                  {frontFoliage.map(renderElement)}
                </AnimatePresence>
              </g>

              {/* Layer 8: Standing Pleated Front Wrap & Satin Ribbon */}
              <BouquetWrapFrontAndRibbon palette={wrapPalette} />

              {/* Dev-only Visual Debug Overlay */}
              {isDev && showDebug && (
                <g pointerEvents="none">
                  <ellipse
                    cx="210"
                    cy="176"
                    rx="110"
                    ry="86"
                    stroke="#2563EB"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <path
                    d="M94 202 Q210 250 326 202"
                    stroke="#D97706"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                    fill="none"
                  />
                  {composition.elements.map((el) => {
                    const outOfBounds = el.x < 54 || el.x > 366 || el.y < 48 || el.y > 290;
                    return (
                      <g key={`dbg-${el.id}`}>
                        <circle
                          cx={el.x}
                          cy={el.y}
                          r={el.radius}
                          stroke={outOfBounds ? "#DC2626" : el.type === "flower" ? "#059669" : "#7C3AED"}
                          strokeWidth="0.9"
                          strokeDasharray="2 2"
                          fill="none"
                          opacity="0.7"
                        />
                        <circle
                          cx={el.x}
                          cy={el.y}
                          r="2.4"
                          fill={outOfBounds ? "#DC2626" : "#111827"}
                        />
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>
          </div>
        )}
      </div>

      {/* Bottom Caption + Subtle Wrap Swatches */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6DDD5] pt-3 text-[11px] text-[#8B7D78]">
        <span>
          {activeShapeMeta.name} Silhouette · {wrapPalette.label} Wrap ·{" "}
          {wrapPalette.ribbonName}
        </span>

        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Wrapping paper tone"
        >
          {WRAP_OPTIONS.map((option) => {
            const isSelected = option.id === activeWrap;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setWrapColor(option.id)}
                title={option.label}
                aria-label={`Select ${option.label} wrap`}
                aria-pressed={isSelected}
                className={`h-4 w-4 rounded-full border transition-transform cursor-pointer ${
                  isSelected
                    ? "scale-110 border-[#342B2A] ring-2 ring-[#342B2A]/20"
                    : "border-[#CBBDB2] hover:scale-105"
                }`}
                style={{ backgroundColor: option.swatch }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
