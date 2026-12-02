"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen, RotateCcw } from "lucide-react";
import { CARD_COLOR_PALETTES } from "@/data/cardTemplates";
import { GreetingCardPreview } from "@/components/card/GreetingCardPreview";
import { GreetingCard } from "@/types/card";

interface InteractiveEnvelopeCardProps {
  card: GreetingCard;
  defaultOpen?: boolean;
}

export function InteractiveEnvelopeCard({
  card,
  defaultOpen = false,
}: InteractiveEnvelopeCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const palette =
    CARD_COLOR_PALETTES.find((p) => p.id === card.colorTheme) ??
    CARD_COLOR_PALETTES[0];
  const recipient = card.recipientName.trim();

  return (
    <div className="flex w-full flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="closed-envelope"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-expanded={false}
            aria-label={
              recipient
                ? `Open envelope for ${recipient}`
                : "Open envelope to read greeting card"
            }
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="group relative w-full max-w-[360px] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] focus-visible:ring-offset-4 rounded-2xl"
          >
            {/* Envelope Body */}
            <div
              className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border shadow-[0_18px_42px_rgba(52,43,42,0.12)] transition-shadow duration-300 group-hover:shadow-[0_24px_54px_rgba(52,43,42,0.16)]"
              style={{
                backgroundColor: palette.accentBg,
                borderColor: palette.border,
              }}
            >
              {/* Subtle inner card peeking hint */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2.5 h-6 rounded-t-lg border-t border-x opacity-70"
                style={{
                  backgroundColor: palette.paperBg,
                  borderColor: palette.border,
                }}
              />

              {/* Bottom & side envelope folds */}
              <svg
                viewBox="0 0 360 248"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                {/* Left & right side flaps */}
                <path
                  d="M0 0 L180 132 L0 248 Z"
                  fill={palette.paperBg}
                  fillOpacity="0.45"
                />
                <path
                  d="M360 0 L180 132 L360 248 Z"
                  fill={palette.paperBg}
                  fillOpacity="0.35"
                />
                {/* Bottom pocket */}
                <path
                  d="M0 248 L180 116 L360 248 Z"
                  fill={palette.paperBg}
                  fillOpacity="0.72"
                  stroke={palette.border}
                  strokeWidth="1.2"
                />
                {/* Top flap shadow */}
                <path
                  d="M0 4 L180 144 L360 4 Z"
                  fill="#342B2A"
                  fillOpacity="0.06"
                />
                {/* Top triangular flap */}
                <path
                  d="M0 0 L180 136 L360 0 Z"
                  fill={palette.accentBg}
                  stroke={palette.border}
                  strokeWidth="1.3"
                />
                {/* Subtle inner stitch/crease on flap */}
                <path
                  d="M14 4 L180 128 L346 4"
                  stroke={palette.border}
                  strokeWidth="0.7"
                  strokeDasharray="3 3"
                  strokeOpacity="0.7"
                />
              </svg>

              {/* Embossed Wax Seal at flap tip */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[53%] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_6px_14px_rgba(52,43,42,0.22),inset_0_2px_3px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: palette.floralPrimary }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-white/90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20V10" />
                    <path d="M12 14c-3.5-1.5-5-4-4-7 2.5 1 4 3 4 7Z" />
                    <path d="M12 12c3.5-1.5 5-4 4-7-2.5 1-4 3-4 7Z" />
                  </svg>
                </div>
              </div>

              {/* Recipient label on bottom pocket */}
              <div className="absolute inset-x-0 bottom-4 z-10 flex flex-col items-center px-4 text-center">
                {recipient && (
                  <p
                    className="font-serif text-base font-medium italic"
                    style={{ color: palette.textPrimary }}
                  >
                    For {recipient}
                  </p>
                )}
                <span
                  className="mt-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-medium backdrop-blur-xs transition-colors"
                  style={{
                    backgroundColor: `${palette.paperBg}CC`,
                    borderColor: palette.border,
                    color: palette.textMuted,
                  }}
                >
                  <MailOpen className="h-3 w-3" aria-hidden="true" />
                  <span>Click envelope to open card</span>
                </span>
              </div>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="opened-card"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            className="flex w-full flex-col items-center"
          >
            <GreetingCardPreview card={card} />

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD5] bg-[#F5EEE8]/80 px-3.5 py-1.5 text-xs font-medium text-[#8B7D78] transition-colors hover:border-[#B86F78] hover:text-[#342B2A] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Tuck card back into envelope</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
