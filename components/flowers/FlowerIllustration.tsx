"use client";

import React from "react";

export interface SvgFlowerPalette {
  id?: string;
  name?: string;
  primary: string;
  secondary: string;
  center: string;
}

interface FlowerIllustrationProps {
  flowerId: string;
  colorOption?: SvgFlowerPalette;
  withStem?: boolean;
  className?: string;
  embedded?: boolean;
  centerOrigin?: boolean;
}

const DEFAULT_COLORS: SvgFlowerPalette = {
  id: "default",
  name: "Default",
  primary: "#C97D86",
  secondary: "#EAB8BE",
  center: "#9D555E",
};

export function FlowerIllustration({
  flowerId,
  colorOption = DEFAULT_COLORS,
  withStem = false,
  className = "w-full h-full",
  embedded = false,
  centerOrigin = false,
}: FlowerIllustrationProps) {
  const { primary, secondary, center } = colorOption;
  const stroke = "#4A3B39";
  const stemGreen = "#71866E";
  const leafLight = "#8FA38B";

  const renderStem = () => {
    if (!withStem) return null;
    return (
      <g>
        <path
          d="M50 56 C49 78, 51 98, 50 132"
          stroke={stemGreen}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M50 88 C39 81, 31 85, 29 93 C36 96, 44 94, 50 88 Z"
          fill={stemGreen}
          stroke={stroke}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <path
          d="M50 102 C61 95, 69 98, 71 106 C64 110, 56 108, 50 102 Z"
          fill={leafLight}
          stroke={stroke}
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
      </g>
    );
  };

  const renderBloom = () => {
    switch (flowerId) {
      case "garden-rose":
        return (
          <g>
            {/* Outer calyx leaves */}
            <path
              d="M34 50 C28 57, 36 62, 43 56 Z"
              fill={stemGreen}
              opacity="0.85"
            />
            <path
              d="M66 50 C72 57, 64 62, 57 56 Z"
              fill={stemGreen}
              opacity="0.85"
            />
            {/* Outer ruffled petals */}
            <path
              d="M50 18 C34 17, 23 30, 26 44 C29 56, 41 60, 50 60 C59 60, 71 56, 74 44 C77 30, 66 17, 50 18 Z"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
            <path
              d="M31 28 C25 36, 28 50, 40 54 C46 56, 54 56, 60 54 C72 50, 75 36, 69 28 C62 22, 38 22, 31 28 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            {/* Inner spiral */}
            <path
              d="M37 35 C35 44, 42 50, 50 50 C58 50, 65 44, 63 35 C61 28, 40 28, 37 35 Z"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <path
              d="M42 38 C42 44, 46 47, 50 47 C55 47, 58 43, 57 38 C56 33, 44 33, 42 38 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <path
              d="M46 39 C47 36, 53 36, 53 40 C53 43, 48 44, 47 41 C46 39, 49 38, 51 39"
              fill={center}
              stroke={stroke}
              strokeWidth="1"
              strokeLinecap="round"
              strokeOpacity="0.55"
            />
          </g>
        );

      case "tulip":
        return (
          <g>
            {/* Back center petal */}
            <path
              d="M50 14 C41 24, 40 38, 50 54 C60 38, 59 24, 50 14 Z"
              fill={center}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            {/* Left petal */}
            <path
              d="M32 22 C28 36, 33 52, 48 56 C52 44, 45 27, 32 22 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
            {/* Right petal */}
            <path
              d="M68 22 C72 36, 67 52, 52 56 C48 44, 55 27, 68 22 Z"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
            {/* Front cup */}
            <path
              d="M39 28 C37 42, 42 54, 50 57 C58 54, 63 42, 61 28 C56 33, 44 33, 39 28 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1.05"
              strokeOpacity="0.42"
            />
          </g>
        );

      case "daisy": {
        const angles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
        return (
          <g>
            {angles.map((angle, idx) => (
              <ellipse
                key={angle}
                cx="50"
                cy="24"
                rx="4.8"
                ry="13.5"
                transform={`rotate(${angle} 50 40)`}
                fill={idx % 2 === 0 ? primary : secondary}
                stroke={stroke}
                strokeWidth="0.9"
                strokeOpacity="0.38"
              />
            ))}
            <circle
              cx="50"
              cy="40"
              r="9.2"
              fill={center}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <circle cx="47.5" cy="38" r="1.1" fill="#FFF7DF" opacity="0.7" />
            <circle cx="52.5" cy="41.5" r="0.9" fill="#FFF7DF" opacity="0.6" />
          </g>
        );
      }

      case "sunflower": {
        const outerAngles = Array.from({ length: 16 }, (_, i) => i * 22.5);
        const innerAngles = Array.from({ length: 16 }, (_, i) => i * 22.5 + 11.25);
        return (
          <g>
            {outerAngles.map((angle) => (
              <path
                key={`o-${angle}`}
                d="M50 12 C53.5 21, 53.5 29, 50 36 C46.5 29, 46.5 21, 50 12 Z"
                transform={`rotate(${angle} 50 40)`}
                fill={secondary}
                stroke={stroke}
                strokeWidth="0.85"
                strokeOpacity="0.38"
              />
            ))}
            {innerAngles.map((angle) => (
              <path
                key={`i-${angle}`}
                d="M50 15 C53 23, 53 30, 50 36 C47 30, 47 23, 50 15 Z"
                transform={`rotate(${angle} 50 40)`}
                fill={primary}
                stroke={stroke}
                strokeWidth="0.85"
                strokeOpacity="0.38"
              />
            ))}
            <circle
              cx="50"
              cy="40"
              r="11.5"
              fill={center}
              stroke={stroke}
              strokeWidth="1.1"
              strokeOpacity="0.5"
            />
            <circle
              cx="50"
              cy="40"
              r="7.8"
              fill="none"
              stroke="#8B6B56"
              strokeWidth="1"
              strokeDasharray="1.5 2.2"
            />
          </g>
        );
      }

      case "lily": {
        const petalAngles = [0, 60, 120, 180, 240, 300];
        return (
          <g>
            {petalAngles.map((angle, idx) => (
              <path
                key={angle}
                d="M50 13 C56 22, 57 34, 50 41 C43 34, 44 22, 50 13 Z"
                transform={`rotate(${angle} 50 40)`}
                fill={idx % 2 === 0 ? primary : secondary}
                stroke={stroke}
                strokeWidth="1"
                strokeOpacity="0.4"
              />
            ))}
            {/* Delicate stamens */}
            {[25, 95, 165, 235, 305].map((a) => (
              <g key={a} transform={`rotate(${a} 50 40)`}>
                <line
                  x1="50"
                  y1="40"
                  x2="50"
                  y2="29"
                  stroke={stemGreen}
                  strokeWidth="0.9"
                />
                <ellipse cx="50" cy="28" rx="1.6" ry="0.9" fill={center} />
              </g>
            ))}
            <circle cx="50" cy="40" r="2.6" fill={stemGreen} opacity="0.8" />
          </g>
        );
      }

      case "lavender": {
        const buds = [
          { x: 50, y: 14, r: 2.6 },
          { x: 46, y: 19, r: 2.8 },
          { x: 54, y: 20, r: 2.8 },
          { x: 45, y: 26, r: 3.1 },
          { x: 55, y: 27, r: 3.1 },
          { x: 50, y: 23, r: 3 },
          { x: 45, y: 34, r: 3.2 },
          { x: 55, y: 35, r: 3.2 },
          { x: 50, y: 31, r: 3.1 },
          { x: 46, y: 42, r: 3 },
          { x: 54, y: 43, r: 3 },
          { x: 50, y: 48, r: 2.8 },
        ];
        return (
          <g>
            <line
              x1="50"
              y1="15"
              x2="50"
              y2="58"
              stroke={stemGreen}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {buds.map((bud, idx) => (
              <ellipse
                key={idx}
                cx={bud.x}
                cy={bud.y}
                rx={bud.r}
                ry={bud.r * 1.45}
                fill={idx % 3 === 0 ? secondary : idx % 2 === 0 ? primary : center}
                stroke={stroke}
                strokeWidth="0.7"
                strokeOpacity="0.35"
              />
            ))}
          </g>
        );
      }

      case "carnation":
        return (
          <g>
            {/* Calyx */}
            <path
              d="M42 52 L50 61 L58 52 Z"
              fill={stemGreen}
              stroke={stroke}
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            {/* Ruffled outer layer */}
            <path
              d="M27 39 C26 30, 33 23, 41 25 C44 19, 56 19, 59 25 C67 23, 74 30, 73 39 C72 48, 63 54, 50 54 C37 54, 28 48, 27 39 Z"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1.05"
              strokeOpacity="0.42"
            />
            {/* Mid scalloped petals */}
            <path
              d="M32 39 C32 31, 39 27, 45 29 C48 24, 53 24, 56 29 C62 27, 68 32, 68 39 C67 46, 59 51, 50 51 C41 51, 33 46, 32 39 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="0.95"
              strokeOpacity="0.4"
            />
            {/* Inner ruffled core */}
            <path
              d="M39 39 C39 34, 44 31, 50 32 C56 31, 61 34, 61 39 C60 44, 55 47, 50 47 C45 47, 40 44, 39 39 Z"
              fill={center}
              opacity="0.75"
            />
            <path
              d="M43 37 L46 40 L50 36 L54 40 L57 37"
              fill="none"
              stroke={secondary}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        );

      case "orchid":
        return (
          <g>
            {/* Top sepal */}
            <ellipse
              cx="50"
              cy="22"
              rx="7"
              ry="12"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            {/* Left & right wing petals */}
            <path
              d="M48 37 C35 24, 22 29, 25 41 C28 50, 41 47, 48 41 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1.05"
              strokeOpacity="0.42"
            />
            <path
              d="M52 37 C65 24, 78 29, 75 41 C72 50, 59 47, 52 41 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1.05"
              strokeOpacity="0.42"
            />
            {/* Lower sepals */}
            <ellipse
              cx="42"
              cy="50"
              rx="6"
              ry="9"
              transform="rotate(-24 42 50)"
              fill={secondary}
              stroke={stroke}
              strokeWidth="0.95"
              strokeOpacity="0.38"
            />
            <ellipse
              cx="58"
              cy="50"
              rx="6"
              ry="9"
              transform="rotate(24 58 50)"
              fill={secondary}
              stroke={stroke}
              strokeWidth="0.95"
              strokeOpacity="0.38"
            />
            {/* Orchid lip */}
            <path
              d="M44 39 C43 47, 47 52, 50 52 C53 52, 57 47, 56 39 C53 37, 47 37, 44 39 Z"
              fill={center}
              stroke={stroke}
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <circle cx="50" cy="40" r="2.2" fill="#F6E3B4" />
          </g>
        );

      case "peony":
        return (
          <g>
            {/* Outer lush petals */}
            <circle
              cx="37"
              cy="39"
              r="14"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <circle
              cx="63"
              cy="39"
              r="14"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <circle
              cx="50"
              cy="29"
              r="14.5"
              fill={secondary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            <circle
              cx="50"
              cy="47"
              r="13.5"
              fill={primary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.38"
            />
            {/* Mid cupped petals */}
            <path
              d="M33 38 C33 27, 67 27, 67 38 C67 50, 33 50, 33 38 Z"
              fill={primary}
              stroke={stroke}
              strokeWidth="1"
              strokeOpacity="0.4"
            />
            <path
              d="M38 35 C41 26, 59 26, 62 35 C60 46, 40 46, 38 35 Z"
              fill={secondary}
              stroke={stroke}
              strokeWidth="0.95"
              strokeOpacity="0.35"
            />
            {/* Golden stamen center */}
            <circle cx="50" cy="37" r="4.8" fill={center} />
            <circle cx="48.5" cy="36" r="1.2" fill="#FFF7DD" opacity="0.8" />
          </g>
        );

      case "babys-breath":
      default: {
        const florets = [
          { x: 50, y: 18, r: 3.6 },
          { x: 37, y: 24, r: 3.4 },
          { x: 63, y: 23, r: 3.5 },
          { x: 29, y: 35, r: 3.2 },
          { x: 45, y: 31, r: 3.8 },
          { x: 57, y: 33, r: 3.6 },
          { x: 71, y: 35, r: 3.2 },
          { x: 38, y: 44, r: 3.4 },
          { x: 51, y: 45, r: 3.7 },
          { x: 63, y: 44, r: 3.3 },
        ];
        return (
          <g>
            {/* Airy branching stems */}
            <path
              d="M50 58 L50 20 M50 48 L37 25 M50 46 L63 24 M44 37 L29 35 M56 38 L71 35 M50 50 L38 44 M50 50 L63 44"
              stroke={stemGreen}
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
            />
            {florets.map((f, idx) => (
              <g key={idx}>
                <circle
                  cx={f.x}
                  cy={f.y}
                  r={f.r}
                  fill={idx % 2 === 0 ? primary : secondary}
                  stroke={stroke}
                  strokeWidth="0.75"
                  strokeOpacity="0.35"
                />
                <circle cx={f.x} cy={f.y} r={1.1} fill={center} />
              </g>
            ))}
          </g>
        );
      }
    }
  };

  if (embedded) {
    return (
      <g transform={centerOrigin ? "translate(-50, -40)" : undefined}>
        {renderStem()}
        {renderBloom()}
      </g>
    );
  }

  return (
    <svg
      viewBox={withStem ? "0 0 100 136" : "0 0 100 72"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderStem()}
      {renderBloom()}
    </svg>
  );
}
