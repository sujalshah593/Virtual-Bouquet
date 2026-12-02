"use client";

import React from "react";

export function HeroBouquetIllustration({
  className = "w-full max-w-[440px] h-auto",
}: {
  className?: string;
}) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Soft botanical halo */}
      <div
        className="absolute inset-6 rounded-full bg-[#F2DADA]/45 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 420 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto drop-shadow-[0_18px_35px_rgba(52,43,42,0.08)]"
        role="img"
        aria-label="Digital bouquet wrapped in linen paper with real garden roses, peonies, tulips, lavender, lily, and eucalyptus"
      >
        <defs>
          <clipPath id="hero-bouquet-clip">
            <rect x="0" y="0" width="420" height="400" />
          </clipPath>
        </defs>

        {/* Back wrapping paper fold */}
        <path
          d="M112 222 L210 170 L308 222 L252 408 L168 408 Z"
          fill="#E8DDD2"
          stroke="#4A3B39"
          strokeWidth="1.2"
          strokeOpacity="0.35"
        />
        <path
          d="M132 222 L210 184 L288 222"
          stroke="#CFC0B2"
          strokeWidth="1.2"
        />

        {/* Botanical eucalyptus & foliage sprigs */}
        <g opacity="0.92">
          <path
            d="M175 260 C145 215, 120 175, 100 132"
            stroke="#71866E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {[
            { cx: 145, cy: 215, rx: 12, ry: 8, rot: -35 },
            { cx: 124, cy: 190, rx: 11, ry: 7.5, rot: 25 },
            { cx: 115, cy: 162, rx: 10, ry: 7, rot: -30 },
            { cx: 98, cy: 142, rx: 9, ry: 6.5, rot: 20 },
          ].map((leaf, i) => (
            <ellipse
              key={`le-${i}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
              fill={i % 2 === 0 ? "#71866E" : "#8FA38B"}
              stroke="#4A3B39"
              strokeWidth="0.9"
              strokeOpacity="0.35"
            />
          ))}

          <path
            d="M245 260 C275 215, 300 172, 322 128"
            stroke="#71866E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {[
            { cx: 274, cy: 212, rx: 12, ry: 8, rot: 35 },
            { cx: 295, cy: 186, rx: 11, ry: 7.5, rot: -25 },
            { cx: 306, cy: 158, rx: 10, ry: 7, rot: 30 },
            { cx: 322, cy: 138, rx: 9, ry: 6.5, rot: -20 },
          ].map((leaf, i) => (
            <ellipse
              key={`re-${i}`}
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
              fill={i % 2 === 0 ? "#8FA38B" : "#71866E"}
              stroke="#4A3B39"
              strokeWidth="0.9"
              strokeOpacity="0.35"
            />
          ))}
        </g>

        {/* Visible stems peeking below wrap */}
        <g stroke="#647861" strokeWidth="3.2" strokeLinecap="round">
          <line x1="194" y1="395" x2="188" y2="448" />
          <line x1="204" y1="398" x2="201" y2="454" />
          <line x1="214" y1="398" x2="217" y2="452" />
          <line x1="224" y1="395" x2="231" y2="446" />
        </g>

        {/* Real Flower PNG Composition */}
        <g clipPath="url(#hero-bouquet-clip)">
          {/* Back tall lavender & lily */}
          <g transform="translate(152, 134) rotate(-18) scale(0.96)">
            <image
              href="/flowers/lavender.png"
              x="-52"
              y="-64"
              width="104"
              height="156"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(268, 132) rotate(18) scale(0.96)">
            <image
              href="/flowers/lavender.png"
              x="-52"
              y="-64"
              width="104"
              height="156"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(210, 126) scale(1.06)">
            <image
              href="/flowers/lily.png"
              x="-56"
              y="-64"
              width="112"
              height="156"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* Mid-layer tulip, baby's breath & carnation */}
          <g transform="translate(140, 174) rotate(-15) scale(1.0)">
            <image
              href="/flowers/tulip.png"
              x="-52"
              y="-58"
              width="104"
              height="148"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(278, 176) rotate(15) scale(1.0)">
            <image
              href="/flowers/carnation.png"
              x="-52"
              y="-58"
              width="104"
              height="148"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(116, 200) rotate(-22) scale(0.9)">
            <image
              href="/flowers/babys-breath.png"
              x="-52"
              y="-52"
              width="104"
              height="104"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>

          {/* Hero focal rose, peony & daisy */}
          <g transform="translate(174, 188) rotate(-8) scale(1.12)">
            <image
              href="/flowers/garden-rose.png"
              x="-56"
              y="-58"
              width="112"
              height="148"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(248, 192) rotate(10) scale(1.0)">
            <image
              href="/flowers/peony.png"
              x="-48"
              y="-48"
              width="96"
              height="96"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
          <g transform="translate(210, 218) scale(0.92)">
            <image
              href="/flowers/daisy.png"
              x="-44"
              y="-44"
              width="88"
              height="88"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>

        {/* Front wrapping paper cone */}
        <path
          d="M112 222 L210 278 L308 222 L252 408 L168 408 Z"
          fill="#F5EEE8"
          stroke="#4A3B39"
          strokeWidth="1.2"
          strokeOpacity="0.38"
        />
        <path
          d="M112 222 L210 408 M308 222 L210 408"
          stroke="#D9CCC0"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <path
          d="M150 245 L210 278 L270 245 L245 408 L175 408 Z"
          fill="#EFE5DC"
          opacity="0.7"
        />

        {/* Satin Rose Ribbon & Bow */}
        <rect
          x="167"
          y="336"
          width="86"
          height="14"
          rx="4"
          fill="#B86F78"
          stroke="#4A3B39"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M208 343 C190 328, 174 334, 178 345 C182 354, 198 349, 208 343 Z"
          fill="#C97D86"
          stroke="#4A3B39"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M212 343 C230 328, 246 334, 242 345 C238 354, 222 349, 212 343 Z"
          fill="#C97D86"
          stroke="#4A3B39"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <path
          d="M205 347 L190 388 L199 384 L208 349 Z"
          fill="#B86F78"
          stroke="#4A3B39"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
        <path
          d="M215 347 L230 388 L221 384 L212 349 Z"
          fill="#B86F78"
          stroke="#4A3B39"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
        <circle
          cx="210"
          cy="343"
          r="5.5"
          fill="#A65E67"
          stroke="#4A3B39"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}
