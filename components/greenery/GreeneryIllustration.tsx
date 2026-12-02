"use client";

import React from "react";
import { GreeneryColorOption } from "@/types/greenery";

interface GreeneryIllustrationProps {
  greeneryId: string;
  colorOption?: GreeneryColorOption;
  className?: string;
  embedded?: boolean;
}

const DEFAULT_COLOR: GreeneryColorOption = {
  id: "default",
  name: "Sage",
  hex: "#71866E",
  primary: "#71866E",
  secondary: "#94AA8F",
  stem: "#556852",
};

export function GreeneryIllustration({
  greeneryId,
  colorOption = DEFAULT_COLOR,
  className = "w-full h-full",
  embedded = false,
}: GreeneryIllustrationProps) {
  const { primary, secondary, stem } = colorOption;

  const renderSprig = () => {
    switch (greeneryId) {
      case "eucalyptus":
        return (
          <g>
            <path
              d="M50 112 C48 82, 52 46, 50 14"
              stroke={stem}
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            {[
              { cx: 38, cy: 86, rx: 11, ry: 8, rot: -25, fill: primary },
              { cx: 62, cy: 78, rx: 11, ry: 8, rot: 25, fill: secondary },
              { cx: 39, cy: 62, rx: 10, ry: 7.5, rot: -20, fill: secondary },
              { cx: 61, cy: 54, rx: 10, ry: 7.5, rot: 20, fill: primary },
              { cx: 41, cy: 38, rx: 9, ry: 6.5, rot: -18, fill: primary },
              { cx: 59, cy: 31, rx: 8.5, ry: 6, rot: 18, fill: secondary },
              { cx: 50, cy: 17, rx: 6.5, ry: 7.5, rot: 0, fill: primary },
            ].map((leaf, idx) => (
              <ellipse
                key={idx}
                cx={leaf.cx}
                cy={leaf.cy}
                rx={leaf.rx}
                ry={leaf.ry}
                transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
                fill={leaf.fill}
              />
            ))}
          </g>
        );

      case "silver-dollar-eucalyptus":
        return (
          <g>
            <path
              d="M50 112 C52 80, 48 48, 50 16"
              stroke={stem}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            {[
              { cx: 35, cy: 84, r: 12, fill: primary },
              { cx: 65, cy: 74, r: 12, fill: secondary },
              { cx: 36, cy: 56, r: 11, fill: secondary },
              { cx: 64, cy: 46, r: 11, fill: primary },
              { cx: 40, cy: 29, r: 9, fill: primary },
              { cx: 58, cy: 22, r: 8.5, fill: secondary },
            ].map((coin, idx) => (
              <circle
                key={idx}
                cx={coin.cx}
                cy={coin.cy}
                r={coin.r}
                fill={coin.fill}
                opacity="0.95"
              />
            ))}
          </g>
        );

      case "italian-ruscus":
        return (
          <g>
            <path
              d="M50 112 C46 78, 55 44, 48 12"
              stroke={stem}
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
            {[
              { x: 48, y: 88, rot: -42, fill: primary },
              { x: 50, y: 74, rot: 40, fill: secondary },
              { x: 48, y: 58, rot: -38, fill: primary },
              { x: 51, y: 44, rot: 36, fill: secondary },
              { x: 49, y: 28, rot: -32, fill: primary },
              { x: 48, y: 15, rot: 12, fill: secondary },
            ].map((l, idx) => (
              <path
                key={idx}
                d="M0 0 C-6 -9, -5 -22, 0 -28 C5 -22, 6 -9, 0 0 Z"
                transform={`translate(${l.x}, ${l.y}) rotate(${l.rot})`}
                fill={l.fill}
              />
            ))}
          </g>
        );

      case "olive-branch":
        return (
          <g>
            <path
              d="M50 112 C49 78, 52 46, 49 14"
              stroke={stem}
              strokeWidth="2.3"
              strokeLinecap="round"
              fill="none"
            />
            {[
              { x: 49, y: 90, rot: -45, fill: primary },
              { x: 50, y: 80, rot: 44, fill: secondary },
              { x: 50, y: 66, rot: -42, fill: secondary },
              { x: 51, y: 56, rot: 42, fill: primary },
              { x: 50, y: 42, rot: -36, fill: primary },
              { x: 50, y: 32, rot: 36, fill: secondary },
              { x: 49, y: 18, rot: -8, fill: primary },
            ].map((l, idx) => (
              <ellipse
                key={idx}
                cx="0"
                cy="-13"
                rx="4.2"
                ry="13"
                transform={`translate(${l.x}, ${l.y}) rotate(${l.rot})`}
                fill={l.fill}
              />
            ))}
            <circle cx="45" cy="70" r="3.4" fill="#5D6B4A" />
            <circle cx="55" cy="48" r="3.2" fill="#5D6B4A" />
          </g>
        );

      case "fern":
        return (
          <g>
            <path
              d="M50 112 C49 76, 50 42, 50 14"
              stroke={stem}
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const y = 92 - i * 10;
              const w = 24 - i * 2.2;
              return (
                <g key={i}>
                  <path
                    d={`M50 ${y} Q${50 - w * 0.6} ${y - 6} ${50 - w} ${y - 2} Q${50 - w * 0.5} ${y + 3} 50 ${y + 2} Z`}
                    fill={i % 2 === 0 ? primary : secondary}
                  />
                  <path
                    d={`M50 ${y - 2} Q${50 + w * 0.6} ${y - 8} ${50 + w} ${y - 4} Q${50 + w * 0.5} ${y + 1} 50 ${y} Z`}
                    fill={i % 2 === 0 ? secondary : primary}
                  />
                </g>
              );
            })}
          </g>
        );

      case "babys-breath-foliage":
        return (
          <g>
            <path
              d="M50 112 L50 32 M50 80 L30 46 M50 74 L70 42 M40 62 L24 62 M60 58 L76 58 M50 52 L38 24 M50 50 L64 24"
              stroke={stem}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            {[
              [50, 22],
              [38, 24],
              [64, 24],
              [30, 46],
              [70, 42],
              [24, 62],
              [76, 58],
              [44, 40],
              [57, 38],
              [37, 56],
              [63, 52],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="4.6"
                  fill={idx % 2 === 0 ? primary : secondary}
                  stroke={stem}
                  strokeWidth="0.6"
                  strokeOpacity="0.35"
                />
                <circle cx={cx} cy={cy} r="1.3" fill="#D9C89A" />
              </g>
            ))}
          </g>
        );

      case "salal-leaves":
        return (
          <g>
            <path
              d="M50 112 L50 28"
              stroke={stem}
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M50 86 C30 84, 20 68, 28 52 C38 56, 46 70, 50 86 Z"
              fill={primary}
            />
            <path
              d="M50 78 C70 76, 80 60, 72 44 C62 48, 54 62, 50 78 Z"
              fill={secondary}
            />
            <path
              d="M50 54 C32 48, 28 30, 42 18 C52 24, 54 40, 50 54 Z"
              fill={primary}
            />
            <path
              d="M50 48 C68 42, 72 26, 60 16 C50 22, 48 36, 50 48 Z"
              fill={secondary}
            />
          </g>
        );

      case "leatherleaf-fern":
        return (
          <g>
            <path
              d="M50 112 L50 16"
              stroke={stem}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 90 - i * 13;
              const spread = 28 - i * 3.8;
              return (
                <g key={i}>
                  <polygon
                    points={`50,${y} ${50 - spread},${y - 7} ${50 - spread * 0.55},${y - 12} 50,${y - 4}`}
                    fill={i % 2 === 0 ? primary : secondary}
                  />
                  <polygon
                    points={`50,${y - 2} ${50 + spread},${y - 9} ${50 + spread * 0.55},${y - 14} 50,${y - 6}`}
                    fill={i % 2 === 0 ? secondary : primary}
                  />
                </g>
              );
            })}
          </g>
        );

      case "dusty-miller":
        return (
          <g>
            <path
              d="M50 112 L50 34"
              stroke={stem}
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            {/* Scalloped velvety leaves */}
            <path
              d="M50 86 C32 82, 22 68, 28 56 C32 60, 34 52, 40 54 C42 62, 48 74, 50 86 Z"
              fill={primary}
            />
            <path
              d="M50 80 C68 76, 78 62, 72 50 C68 54, 66 46, 60 48 C58 56, 52 68, 50 80 Z"
              fill={secondary}
            />
            <path
              d="M50 58 C34 46, 36 24, 50 16 C64 24, 66 46, 50 58 Z"
              fill={primary}
            />
            <path
              d="M44 46 C40 36, 44 24, 50 20 C56 24, 60 36, 56 46 Z"
              fill={secondary}
            />
          </g>
        );

      case "wax-flower":
        return (
          <g>
            <path
              d="M50 112 L50 22 M50 76 L32 48 M50 70 L68 44 M50 52 L36 28 M50 48 L64 26"
              stroke={stem}
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
            {/* Fine pine-like needles */}
            {[
              [42, 86, -40],
              [58, 82, 40],
              [36, 60, -35],
              [64, 56, 35],
            ].map(([x, y, r], i) => (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x + Math.sin((r * Math.PI) / 180) * 14}
                y2={y - Math.cos((r * Math.PI) / 180) * 14}
                stroke={stem}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            ))}
            {/* Tiny wax blossoms */}
            {[
              [50, 20],
              [32, 46],
              [68, 42],
              [36, 28],
              [64, 26],
              [44, 58],
              [58, 56],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="5.2"
                  fill={idx % 2 === 0 ? primary : secondary}
                />
                <circle cx={cx} cy={cy} r="2" fill="#8C5960" opacity="0.7" />
              </g>
            ))}
          </g>
        );

      case "myrtle":
        return (
          <g>
            <path
              d="M50 112 L50 16 M50 78 L34 46 M50 70 L66 42"
              stroke={stem}
              strokeWidth="1.9"
              strokeLinecap="round"
              fill="none"
            />
            {[
              [42, 88, -32],
              [58, 86, 32],
              [36, 64, -36],
              [64, 60, 36],
              [34, 46, -24],
              [66, 42, 24],
              [43, 52, -30],
              [57, 48, 30],
              [44, 32, -26],
              [56, 28, 26],
              [50, 16, 0],
            ].map(([cx, cy, rot], idx) => (
              <ellipse
                key={idx}
                cx={cx}
                cy={cy}
                rx="4.2"
                ry="7.5"
                transform={`rotate(${rot} ${cx} ${cy})`}
                fill={idx % 2 === 0 ? primary : secondary}
              />
            ))}
          </g>
        );

      case "ivy":
      default:
        return (
          <g>
            <path
              d="M50 112 C44 82, 58 54, 44 20"
              stroke={stem}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            {[
              { x: 46, y: 84, rot: -25, s: 1.0, fill: primary },
              { x: 54, y: 64, rot: 25, s: 0.92, fill: secondary },
              { x: 44, y: 42, rot: -20, s: 0.85, fill: primary },
              { x: 48, y: 22, rot: 10, s: 0.78, fill: secondary },
            ].map((leaf, idx) => (
              <path
                key={idx}
                d="M0 0 L-12 -6 L-8 -16 L0 -24 L8 -16 L12 -6 Z"
                transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot}) scale(${leaf.s})`}
                fill={leaf.fill}
              />
            ))}
          </g>
        );
    }
  };

  if (embedded) {
    return <g transform="translate(-50, -56)">{renderSprig()}</g>;
  }

  return (
    <svg
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderSprig()}
    </svg>
  );
}
