"use client";

import React from "react";
import { CardColorPalette, CardTemplateId } from "@/types/card";

interface CardTemplateArtworkProps {
  templateId: CardTemplateId;
  palette: CardColorPalette;
  uid: string;
}

/**
 * Reusable detailed botanical rose/blossom cluster for corner & crest artwork.
 */
function BlossomCluster({
  palette,
  scale = 1,
}: {
  palette: CardColorPalette;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      {/* Delicate curving stems */}
      <path
        d="M2 54 C6 34, 18 16, 42 6"
        stroke={palette.stem}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M12 38 C22 34, 32 34, 40 38"
        stroke={palette.stem}
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M24 20 C24 11, 28 5, 34 2"
        stroke={palette.stem}
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />

      {/* Veined leaves */}
      <g>
        <path
          d="M11 38 C4 30, 5 20, 14 19 C17 26, 16 33, 11 38 Z"
          fill={palette.stem}
          fillOpacity="0.28"
          stroke={palette.stem}
          strokeWidth="0.95"
        />
        <path
          d="M11 37 C11 31, 12 25, 13 21"
          stroke={palette.stem}
          strokeWidth="0.65"
          strokeOpacity="0.7"
        />
      </g>
      <g>
        <path
          d="M22 25 C28 16, 39 16, 41 24 C34 28, 27 28, 22 25 Z"
          fill={palette.stem}
          fillOpacity="0.24"
          stroke={palette.stem}
          strokeWidth="0.95"
        />
        <path
          d="M23 25 C29 23, 34 22, 39 23"
          stroke={palette.stem}
          strokeWidth="0.65"
          strokeOpacity="0.7"
        />
      </g>
      <g>
        <path
          d="M32 36 C38 33, 45 36, 46 42 C40 43, 35 41, 32 36 Z"
          fill={palette.stem}
          fillOpacity="0.2"
          stroke={palette.stem}
          strokeWidth="0.85"
        />
      </g>

      {/* Small side bud */}
      <g transform="translate(34, 4)">
        <path
          d="M0 4 C-3 0, -2 -5, 1 -6 C4 -5, 4 0, 0 4 Z"
          fill={palette.floralSecondary}
          stroke={palette.floralPrimary}
          strokeWidth="0.85"
        />
        <path
          d="M-2 3 C0 5, 2 5, 3 3"
          stroke={palette.stem}
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Layered main blossom */}
      <g transform="translate(17, 17)">
        {/* Outer petals */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-5.5"
            rx="4.3"
            ry="5.8"
            transform={`rotate(${deg})`}
            fill={palette.floralSecondary}
            fillOpacity="0.88"
            stroke={palette.floralPrimary}
            strokeWidth="0.75"
            strokeOpacity="0.65"
          />
        ))}
        {/* Inner petals */}
        {[36, 108, 180, 252, 324].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-3.1"
            rx="2.6"
            ry="3.6"
            transform={`rotate(${deg})`}
            fill={palette.floralPrimary}
            fillOpacity="0.45"
          />
        ))}
        {/* Flower center */}
        <circle cx="0" cy="0" r="2.6" fill={palette.floralPrimary} />
        <circle
          cx="-0.7"
          cy="-0.7"
          r="0.9"
          fill={palette.paperBg}
          fillOpacity="0.65"
        />
      </g>

      {/* Tiny accent berries/dots */}
      <circle
        cx="44"
        cy="12"
        r="1.6"
        fill={palette.floralPrimary}
        fillOpacity="0.6"
      />
      <circle
        cx="8"
        cy="47"
        r="1.4"
        fill={palette.floralPrimary}
        fillOpacity="0.5"
      />
    </g>
  );
}

/**
 * Fine botanical divider flourish for header/footer accents.
 */
function BotanicalFlourish({
  palette,
  y,
}: {
  palette: CardColorPalette;
  y: number;
}) {
  return (
    <g transform={`translate(160, ${y})`}>
      <line
        x1="-46"
        y1="0"
        x2="-12"
        y2="0"
        stroke={palette.border}
        strokeWidth="0.9"
      />
      <line
        x1="12"
        y1="0"
        x2="46"
        y2="0"
        stroke={palette.border}
        strokeWidth="0.9"
      />
      <path
        d="M-8 0 C-5 -3, -2 -3, 0 0 C-2 3, -5 3, -8 0 Z"
        fill={palette.stem}
        fillOpacity="0.38"
      />
      <path
        d="M8 0 C5 -3, 2 -3, 0 0 C2 3, 5 3, 8 0 Z"
        fill={palette.stem}
        fillOpacity="0.38"
      />
      <circle cx="0" cy="0" r="2.1" fill={palette.floralPrimary} fillOpacity="0.85" />
    </g>
  );
}

export function CardTemplateArtwork({
  templateId,
  palette,
  uid,
}: CardTemplateArtworkProps) {
  switch (templateId) {
    case "minimal-botanical":
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Delicate recessed stationery frame */}
          <rect
            x="16"
            y="16"
            width="288"
            height="368"
            rx="10"
            stroke={palette.border}
            strokeWidth="0.85"
            strokeOpacity="0.7"
          />

          {/* Detailed pressed-botanical sprig at top center */}
          <g transform="translate(160, 26)">
            <path
              d="M0 64 C-2 44, 2 24, 0 4"
              stroke={palette.stem}
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            {/* Left & right veined leaves */}
            <path
              d="M0 50 C-12 43, -20 44, -22 50 C-15 54, -7 54, 0 50 Z"
              fill={palette.stem}
              fillOpacity="0.24"
              stroke={palette.stem}
              strokeWidth="0.95"
            />
            <path
              d="M0 37 C12 30, 20 31, 22 37 C15 41, 7 41, 0 37 Z"
              fill={palette.stem}
              fillOpacity="0.24"
              stroke={palette.stem}
              strokeWidth="0.95"
            />
            <path
              d="M0 24 C-10 18, -16 19, -18 24 C-12 27, -6 27, 0 24 Z"
              fill={palette.stem}
              fillOpacity="0.2"
              stroke={palette.stem}
              strokeWidth="0.9"
            />
            {/* Top multi-petal blossom */}
            <g transform="translate(0, 4)">
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-4.2"
                  rx="3.1"
                  ry="4.5"
                  transform={`rotate(${deg})`}
                  fill={palette.floralSecondary}
                  fillOpacity="0.9"
                  stroke={palette.floralPrimary}
                  strokeWidth="0.7"
                />
              ))}
              <circle cx="0" cy="0" r="2.2" fill={palette.floralPrimary} />
            </g>
          </g>

          <BotanicalFlourish palette={palette} y={360} />
        </svg>
      );

    case "romantic-floral":
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Double arched stationery frame */}
          <path
            d="M18 380 V116 C18 48, 80 18, 160 18 C240 18, 302 48, 302 116 V380 Z"
            stroke={palette.border}
            strokeWidth="1.2"
          />
          <path
            d="M24 374 V118 C24 56, 84 25, 160 25 C236 25, 296 56, 296 118 V374 Z"
            stroke={palette.border}
            strokeWidth="0.7"
            strokeOpacity="0.75"
          />

          {/* Top-left & top-right rose clusters */}
          <g transform="translate(26, 28)">
            <BlossomCluster palette={palette} scale={0.95} />
          </g>
          <g transform="translate(294, 28) scale(-1, 1)">
            <BlossomCluster palette={palette} scale={0.95} />
          </g>

          {/* Bottom floral crest */}
          <BotanicalFlourish palette={palette} y={356} />
        </svg>
      );

    case "vintage-garden":
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer & inner embossed stationery rules */}
          <rect
            x="13"
            y="13"
            width="294"
            height="374"
            rx="9"
            stroke={palette.border}
            strokeWidth="1.4"
          />
          <rect
            x="18"
            y="18"
            width="284"
            height="364"
            rx="6"
            stroke={palette.border}
            strokeWidth="0.85"
            strokeDasharray="3 3"
          />
          <rect
            x="23"
            y="23"
            width="274"
            height="354"
            rx="4"
            stroke={palette.border}
            strokeWidth="0.6"
            strokeOpacity="0.65"
          />

          {/* Four detailed botanical corner garlands */}
          <g transform="translate(24, 24)">
            <BlossomCluster palette={palette} scale={0.86} />
          </g>
          <g transform="translate(296, 24) scale(-1, 1)">
            <BlossomCluster palette={palette} scale={0.86} />
          </g>
          <g transform="translate(24, 376) scale(1, -1)">
            <BlossomCluster palette={palette} scale={0.86} />
          </g>
          <g transform="translate(296, 376) scale(-1, -1)">
            <BlossomCluster palette={palette} scale={0.86} />
          </g>

          {/* Top & bottom center hairline ornaments */}
          <BotanicalFlourish palette={palette} y={356} />
        </svg>
      );

    case "modern-editorial":
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Crisp editorial stationery frame */}
          <rect
            x="22"
            y="22"
            width="276"
            height="356"
            stroke={palette.border}
            strokeWidth="1.05"
          />
          <line
            x1="22"
            y1="66"
            x2="298"
            y2="66"
            stroke={palette.border}
            strokeWidth="0.9"
          />
          <line
            x1="22"
            y1="350"
            x2="298"
            y2="350"
            stroke={palette.border}
            strokeWidth="0.85"
          />

          {/* Pressed botanical specimen in header cell */}
          <g transform="translate(268, 28)">
            <path
              d="M0 32 C-1 22, 1 12, 0 4"
              stroke={palette.stem}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M0 24 C-8 20, -10 15, -6 12 C-2 15, 0 19, 0 24 Z"
              fill={palette.stem}
              fillOpacity="0.28"
              stroke={palette.stem}
              strokeWidth="0.85"
            />
            <path
              d="M0 17 C8 13, 10 8, 6 6 C2 8, 0 12, 0 17 Z"
              fill={palette.stem}
              fillOpacity="0.28"
              stroke={palette.stem}
              strokeWidth="0.85"
            />
            <circle
              cx="0"
              cy="4"
              r="3.2"
              fill={palette.floralSecondary}
              stroke={palette.floralPrimary}
              strokeWidth="0.8"
            />
            <circle cx="0" cy="4" r="1.3" fill={palette.floralPrimary} />
          </g>

          {/* Subtle corner registration ticks */}
          <path
            d="M15 22 H22 V15 M298 15 V22 H305 M15 378 H22 V385 M298 385 V378 H305"
            stroke={palette.border}
            strokeWidth="0.75"
            strokeOpacity="0.8"
          />
        </svg>
      );

    case "watercolor-garden": {
      const gradTopId = `wc-top-${uid}`;
      const gradBotId = `wc-bot-${uid}`;
      const blurId = `wc-blur-${uid}`;
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={gradTopId} cx="35%" cy="35%" r="65%">
              <stop
                offset="0%"
                stopColor={palette.floralPrimary}
                stopOpacity="0.28"
              />
              <stop
                offset="55%"
                stopColor={palette.floralSecondary}
                stopOpacity="0.34"
              />
              <stop
                offset="100%"
                stopColor={palette.floralSecondary}
                stopOpacity="0"
              />
            </radialGradient>
            <radialGradient id={gradBotId} cx="60%" cy="60%" r="65%">
              <stop
                offset="0%"
                stopColor={palette.stem}
                stopOpacity="0.22"
              />
              <stop
                offset="60%"
                stopColor={palette.floralSecondary}
                stopOpacity="0.28"
              />
              <stop
                offset="100%"
                stopColor={palette.floralSecondary}
                stopOpacity="0"
              />
            </radialGradient>
            <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          {/* Soft pigment watercolor washes */}
          <g filter={`url(#${blurId})`}>
            <ellipse
              cx="66"
              cy="56"
              rx="74"
              ry="52"
              fill={`url(#${gradTopId})`}
            />
            <ellipse
              cx="110"
              cy="34"
              rx="50"
              ry="32"
              fill={palette.accentBg}
              fillOpacity="0.75"
            />
            <ellipse
              cx="258"
              cy="348"
              rx="78"
              ry="54"
              fill={`url(#${gradBotId})`}
            />
          </g>

          {/* Subtle deckle-style inner border */}
          <rect
            x="16"
            y="16"
            width="288"
            height="368"
            rx="8"
            stroke={palette.border}
            strokeWidth="0.8"
            strokeOpacity="0.55"
          />

          {/* Painted botanical corner clusters */}
          <g transform="translate(22, 24)" opacity="0.85">
            <BlossomCluster palette={palette} scale={0.85} />
          </g>
          <g transform="translate(298, 376) scale(-1, -1)" opacity="0.85">
            <BlossomCluster palette={palette} scale={0.85} />
          </g>
        </svg>
      );
    }

    case "celebration":
      return (
        <svg
          viewBox="0 0 320 400"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Double festive stationery frame */}
          <rect
            x="16"
            y="16"
            width="288"
            height="368"
            rx="14"
            stroke={palette.floralSecondary}
            strokeWidth="1.4"
          />
          <rect
            x="22"
            y="22"
            width="276"
            height="356"
            rx="10"
            stroke={palette.border}
            strokeWidth="0.75"
            strokeDasharray="2 4"
          />

          {/* Corner floral accents */}
          <g transform="translate(24, 24)">
            <BlossomCluster palette={palette} scale={0.78} />
          </g>
          <g transform="translate(296, 24) scale(-1, 1)">
            <BlossomCluster palette={palette} scale={0.78} />
          </g>

          {/* Top center starburst crest */}
          <g transform="translate(160, 40)">
            <path
              d="M0 -9 V9 M-9 0 H9 M-6 -6 L6 6 M6 -6 L-6 6"
              stroke={palette.floralPrimary}
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="0" cy="0" r="2.5" fill={palette.paperBg} />
            <circle cx="0" cy="0" r="1.4" fill={palette.floralPrimary} />
          </g>

          {/* Delicate botanical confetti */}
          {[
            { cx: 108, cy: 36, r: 2.2, c: palette.floralPrimary },
            { cx: 212, cy: 36, r: 2.2, c: palette.floralPrimary },
            { cx: 42, cy: 356, r: 3.2, c: palette.floralSecondary },
            { cx: 278, cy: 356, r: 3.2, c: palette.floralSecondary },
          ].map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.cx}
              cy={dot.cy}
              r={dot.r}
              fill={dot.c}
              fillOpacity="0.65"
            />
          ))}

          <BotanicalFlourish palette={palette} y={358} />
        </svg>
      );
  }
}
