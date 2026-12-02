"use client";

import React from "react";
import { Check, RotateCcw } from "lucide-react";
import {
  CARD_COLOR_PALETTES,
  CARD_FONT_OPTIONS,
  CARD_MESSAGE_MAX_LENGTH,
  CARD_NAME_MAX_LENGTH,
  CARD_TEMPLATES,
  DEFAULT_GREETING_CARD,
  isCardCustomized,
} from "@/data/cardTemplates";
import { GreetingCardPreview } from "@/components/card/GreetingCardPreview";
import { useBouquetStore } from "@/store/useBouquetStore";

export function GreetingCardDesigner() {
  const hasHydrated = useBouquetStore((s) => s.hasHydrated);
  const greetingCard = useBouquetStore((s) => s.greetingCard);
  const updateGreetingCard = useBouquetStore((s) => s.updateGreetingCard);
  const resetGreetingCard = useBouquetStore((s) => s.resetGreetingCard);

  const card = hasHydrated ? greetingCard : DEFAULT_GREETING_CARD;
  const customized = isCardCustomized(card);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-semibold text-[#342B2A] sm:text-[26px]">
              Write your <span className="italic font-normal">keepsake note</span>
            </h2>
            {customized && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#71866E]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#71866E]">
                <Check className="h-3 w-3" aria-hidden="true" />
                Customized
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-[#8B7D78]">
            Choose a stationery design and add a personal message — or skip this
            step if you prefer to send blooms alone.
          </p>
        </div>

        {customized && (
          <button
            type="button"
            onClick={resetGreetingCard}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DDD5] bg-[#F5EEE8]/70 px-3 py-1.5 text-xs font-medium text-[#8B7D78] transition-colors hover:border-[#B86F78] hover:text-[#342B2A] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Live Card Preview Stage */}
      <div className="rounded-2xl border border-[#E6DDD5] bg-[#F5EEE8]/70 px-4 py-6 sm:px-6">
        <GreetingCardPreview card={card} />
      </div>

      {/* Stationery Template Selector */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B7D78]">
          Card Design
        </span>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {CARD_TEMPLATES.map((tpl) => {
            const isSelected = card.templateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => updateGreetingCard({ templateId: tpl.id })}
                aria-pressed={isSelected}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] ${
                  isSelected
                    ? "border-[#B86F78] bg-[#F2DADA]/30 ring-1 ring-[#B86F78]/25"
                    : "border-[#E6DDD5] bg-[#FBF8F3] hover:border-[#D3C4B8]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1.5">
                  <span className="text-xs font-semibold text-[#342B2A]">
                    {tpl.name}
                  </span>
                  {isSelected && (
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#B86F78] text-[#FBF8F3]">
                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
                <span className="mt-0.5 text-[11px] leading-snug text-[#8B7D78]">
                  {tpl.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Typography & Paper Palette */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B7D78]">
            Typography
          </span>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {CARD_FONT_OPTIONS.map((font) => {
              const isSelected = card.fontStyle === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => updateGreetingCard({ fontStyle: font.id })}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] ${
                    isSelected
                      ? "border-[#B86F78] bg-[#F2DADA]/30 text-[#342B2A]"
                      : "border-[#E6DDD5] bg-[#FBF8F3] text-[#8B7D78] hover:border-[#D3C4B8] hover:text-[#342B2A]"
                  }`}
                >
                  <span className={`text-lg leading-none ${font.className}`}>
                    {font.sample}
                  </span>
                  <span className="mt-1.5 text-[11px] font-medium">
                    {font.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B7D78]">
            Paper Palette
          </span>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {CARD_COLOR_PALETTES.map((palette) => {
              const isSelected = card.colorTheme === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => updateGreetingCard({ colorTheme: palette.id })}
                  aria-pressed={isSelected}
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86F78] ${
                    isSelected
                      ? "border-[#B86F78] bg-[#F2DADA]/25 text-[#342B2A]"
                      : "border-[#E6DDD5] bg-[#FBF8F3] text-[#8B7D78] hover:border-[#D3C4B8] hover:text-[#342B2A]"
                  }`}
                >
                  <span
                    className="h-4 w-4 shrink-0 rounded-full border border-[#342B2A]/15"
                    style={{ backgroundColor: palette.swatch }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-[11px] font-medium">
                    {palette.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Personalization Fields */}
      <div className="space-y-4 rounded-2xl border border-[#E6DDD5] bg-[#FBF8F3] p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="card-recipient"
              className="block text-xs font-medium text-[#342B2A]"
            >
              Recipient Name
            </label>
            <input
              id="card-recipient"
              type="text"
              maxLength={CARD_NAME_MAX_LENGTH}
              value={card.recipientName}
              onChange={(e) =>
                updateGreetingCard({ recipientName: e.target.value })
              }
              placeholder="e.g. Clara"
              className="mt-1.5 w-full rounded-xl border border-[#E6DDD5] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#342B2A] placeholder:text-[#8B7D78]/60 focus:border-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/20"
            />
          </div>

          <div>
            <label
              htmlFor="card-sender"
              className="block text-xs font-medium text-[#342B2A]"
            >
              Your Sign-off
            </label>
            <input
              id="card-sender"
              type="text"
              maxLength={CARD_NAME_MAX_LENGTH}
              value={card.senderName}
              onChange={(e) =>
                updateGreetingCard({ senderName: e.target.value })
              }
              placeholder="e.g. With love, Maya"
              className="mt-1.5 w-full rounded-xl border border-[#E6DDD5] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#342B2A] placeholder:text-[#8B7D78]/60 focus:border-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/20"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="card-message"
              className="block text-xs font-medium text-[#342B2A]"
            >
              Personal Message
            </label>
            <span className="text-[11px] tabular-nums text-[#8B7D78]">
              {card.message.length} / {CARD_MESSAGE_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="card-message"
            rows={4}
            maxLength={CARD_MESSAGE_MAX_LENGTH}
            value={card.message}
            onChange={(e) => updateGreetingCard({ message: e.target.value })}
            placeholder="Wishing you a day filled with quiet joy, warm sunlight, and fresh blooms."
            className="mt-1.5 w-full resize-none rounded-xl border border-[#E6DDD5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#342B2A] placeholder:text-[#8B7D78]/60 focus:border-[#B86F78] focus:outline-none focus:ring-2 focus:ring-[#B86F78]/20"
          />
        </div>
      </div>
    </div>
  );
}
