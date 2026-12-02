"use client";

import React, { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CARD_COLOR_PALETTES,
  CARD_FONT_OPTIONS,
} from "@/data/cardTemplates";
import { CardTemplateArtwork } from "@/components/card/CardTemplateArtwork";
import { GreetingCard } from "@/types/card";

interface GreetingCardPreviewProps {
  card: GreetingCard;
  compact?: boolean;
}

export function GreetingCardPreview({
  card,
  compact = false,
}: GreetingCardPreviewProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");

  const palette =
    CARD_COLOR_PALETTES.find((p) => p.id === card.colorTheme) ??
    CARD_COLOR_PALETTES[0];
  const fontOption =
    CARD_FONT_OPTIONS.find((f) => f.id === card.fontStyle) ??
    CARD_FONT_OPTIONS[0];

  const isEditorial = card.templateId === "modern-editorial";
  const isScript = card.fontStyle === "script";

  const recipientDisplay = card.recipientName.trim() || "Clara";
  const messageDisplay =
    card.message.trim() ||
    "Wishing you a day filled with quiet joy, warm sunlight, and fresh blooms.";
  const senderDisplay = card.senderName.trim() || "With love, Maya";

  const hasRecipient = card.recipientName.trim().length > 0;
  const hasMessage = card.message.trim().length > 0;
  const hasSender = card.senderName.trim().length > 0;

  const grainFilterId = `paper-grain-${uid}`;

  return (
    <div className="flex w-full justify-center py-3 sm:py-4">
      <div
        className={`relative w-full ${
          compact ? "max-w-[280px]" : "max-w-[344px]"
        }`}
      >
        {/* Peeking backing envelope for physical stationery depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-2 rotate-[2.2deg] rounded-xl border transition-colors duration-300"
          style={{
            backgroundColor: palette.accentBg,
            borderColor: palette.border,
            boxShadow:
              "0 10px 26px rgba(52, 43, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
          }}
        >
          {/* Subtle envelope flap crease */}
          <svg
            viewBox="0 0 320 400"
            className="h-full w-full opacity-45"
            fill="none"
          >
            <path
              d="M0 44 L160 148 L320 44"
              stroke={palette.border}
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* Subtle 300gsm cardstock edge thickness */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-y-[2.5px] rounded-xl border"
          style={{
            backgroundColor: palette.accentBg,
            borderColor: palette.border,
          }}
        />

        <AnimatePresence mode="wait">
          <motion.article
            key={`${card.templateId}-${card.colorTheme}`}
            initial={{ opacity: 0.75, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.75, y: -4 }}
            whileHover={compact ? undefined : { y: -2, transition: { duration: 0.25 } }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            aria-label="Greeting card live preview"
            className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border ${
              compact
                ? "min-h-[320px] p-6"
                : "aspect-[4/5] p-8 sm:p-10"
            }`}
            style={{
              backgroundColor: palette.paperBg,
              borderColor: palette.border,
              color: palette.textPrimary,
              boxShadow: [
                "0 2px 4px rgba(52, 43, 42, 0.05)",
                "0 14px 30px rgba(52, 43, 42, 0.10)",
                "0 26px 52px rgba(52, 43, 42, 0.06)",
                "inset 0 1px 0 rgba(255, 255, 255, 0.88)",
                "inset 0 -1px 0 rgba(52, 43, 42, 0.06)",
              ].join(", "),
            }}
          >
            {/* Cotton paper grain texture */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055] mix-blend-multiply"
            >
              <filter id={grainFilterId}>
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.8"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect
                width="100%"
                height="100%"
                filter={`url(#${grainFilterId})`}
              />
            </svg>

            {/* Warm directional paper lighting & subtle edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0) 42%, rgba(52,43,42,0.035) 100%)",
              }}
            />

            {/* Detailed template botanical & stationery artwork */}
            <div
              data-card-artwork-wrapper="true"
              className="pointer-events-none absolute inset-0"
            >
              <CardTemplateArtwork
                templateId={card.templateId}
                palette={palette}
                uid={uid}
              />
            </div>

            {/* Header zone */}
            <div
              className={`relative z-10 ${
                isEditorial ? "pt-1 text-left" : "pt-9 text-center"
              }`}
            >
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.24em]"
                style={{
                  color: palette.textMuted,
                  textShadow: "0 1px 0 rgba(255,255,255,0.7)",
                }}
              >
                {isEditorial ? "PETAL & STEM · NOTE" : "A NOTE FOR YOU"}
              </p>
              {!isEditorial && (
                <div
                  aria-hidden="true"
                  className="mx-auto mt-2.5 h-px w-10 opacity-70"
                  style={{ backgroundColor: palette.border }}
                />
              )}
            </div>

            {/* Center Message Body */}
            <div
              className={`relative z-10 my-auto flex flex-col justify-center overflow-hidden py-4 ${
                fontOption.className
              } ${isEditorial ? "text-left" : "text-center"}`}
              style={{
                textShadow: "0 1px 0 rgba(255,255,255,0.65)",
              }}
            >
              <p
                className={`break-words ${
                  isScript
                    ? compact
                      ? "text-xl"
                      : "text-[26px]"
                    : compact
                      ? "text-sm"
                      : "text-[17px]"
                } font-medium tracking-[0.01em]`}
                style={{
                  color: palette.textPrimary,
                  opacity: hasRecipient ? 1 : 0.48,
                }}
              >
                Dear {recipientDisplay},
              </p>

              <p
                className={`mt-3.5 whitespace-pre-wrap break-words leading-relaxed ${
                  isScript
                    ? compact
                      ? "text-lg leading-snug"
                      : "text-[22px] leading-snug"
                    : compact
                      ? "text-xs"
                      : "text-sm sm:text-[15px]"
                }`}
                style={{
                  color: palette.textPrimary,
                  opacity: hasMessage ? 0.92 : 0.45,
                }}
              >
                {messageDisplay}
              </p>
            </div>

            {/* Sender Sign-off */}
            <div
              className={`relative z-10 pb-3 ${fontOption.className} ${
                isEditorial ? "text-left" : "text-center"
              }`}
              style={{
                textShadow: "0 1px 0 rgba(255,255,255,0.65)",
              }}
            >
              <p
                className={`break-words ${
                  isScript
                    ? compact
                      ? "text-lg"
                      : "text-xl"
                    : compact
                      ? "text-xs"
                      : "text-[15px]"
                } font-medium italic`}
                style={{
                  color: palette.textMuted,
                  opacity: hasSender ? 0.95 : 0.55,
                }}
              >
                {senderDisplay}
              </p>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
