"use client";

import React from "react";
import { WrapColorId } from "@/store/useBouquetStore";

export interface WrapPalette {
  id: WrapColorId;
  label: string;
  swatch: string;
  pleatLight: [string, string, string];
  pleatMid: [string, string, string];
  pleatShadow: [string, string, string];
  frontLeft: [string, string, string];
  frontRight: [string, string, string];
  skirt: [string, string, string, string];
  skirtCrease: string;
  ribbonName: string;
  ribbonStops: [string, string, string, string];
  ribbonBowLeft: string;
  ribbonBowRight: string;
  ribbonTailLeft: string;
  ribbonTailRight: string;
  ribbonFoldLeft: string;
  ribbonFoldRight: string;
  ribbonKnot: string;
}

export const WRAP_PALETTES: Record<WrapColorId, WrapPalette> = {
  linen: {
    id: "linen",
    label: "Linen Paper",
    swatch: "#EAE0D3",
    pleatLight: ["#FAF5EE", "#EADFD1", "#D7C7B5"],
    pleatMid: ["#EFE4D6", "#DFD0BE", "#CBB8A3"],
    pleatShadow: ["#DFD1C1", "#CCB9A5", "#B8A38E"],
    frontLeft: ["#FAF6F0", "#EDE1D3", "#D8C6B3"],
    frontRight: ["#F3EAE0", "#E4D5C4", "#CEBBA6"],
    skirt: ["#D5C3B0", "#EFE5D8", "#E6D8C8", "#CFC0AE"],
    skirtCrease: "#BBA894",
    ribbonName: "Satin Rose Ribbon",
    ribbonStops: ["#9D535D", "#C97E88", "#B86F78", "#8F4852"],
    ribbonBowLeft: "#C87580",
    ribbonBowRight: "#BA6873",
    ribbonTailLeft: "#B86671",
    ribbonTailRight: "#9E4F5A",
    ribbonFoldLeft: "#944751",
    ribbonFoldRight: "#843B45",
    ribbonKnot: "#9E4E58",
  },
  blush: {
    id: "blush",
    label: "Blush Silk",
    swatch: "#EED7DA",
    pleatLight: ["#FDF7F8", "#F1DCE0", "#DFC3C9"],
    pleatMid: ["#F6E6E9", "#E7CED3", "#D4B6BC"],
    pleatShadow: ["#E9D2D7", "#D7B9C0", "#C19FA7"],
    frontLeft: ["#FDF8F9", "#F2DFE3", "#DFC4CA"],
    frontRight: ["#F8ECEE", "#EAD2D7", "#D4B6BD"],
    skirt: ["#D9BDC3", "#F4E4E7", "#ECD7DC", "#D3B6BC"],
    skirtCrease: "#C19FA6",
    ribbonName: "Dusty Mauve Ribbon",
    ribbonStops: ["#7E4552", "#A86674", "#985766", "#6E3A46"],
    ribbonBowLeft: "#AA6876",
    ribbonBowRight: "#9C5B6A",
    ribbonTailLeft: "#995866",
    ribbonTailRight: "#804351",
    ribbonFoldLeft: "#733946",
    ribbonFoldRight: "#632F3B",
    ribbonKnot: "#7E4250",
  },
  sage: {
    id: "sage",
    label: "Sage Mist",
    swatch: "#D5DFD4",
    pleatLight: ["#F4F7F3", "#DEE6DC", "#C6D3C3"],
    pleatMid: ["#E8EEE7", "#D2DDD0", "#B9C7B6"],
    pleatShadow: ["#D6E0D4", "#C0CEBD", "#A7B8A4"],
    frontLeft: ["#F5F8F4", "#E2E9E0", "#CAD5C8"],
    frontRight: ["#ECF1EB", "#D7E0D5", "#BECBB9"],
    skirt: ["#C1CEC0", "#E8EEE7", "#DCE4DA", "#C2CFC0"],
    skirtCrease: "#9EAE9C",
    ribbonName: "Champagne Ribbon",
    ribbonStops: ["#9C7F63", "#C7AA8B", "#B7987A", "#8B6F54"],
    ribbonBowLeft: "#C8AC8E",
    ribbonBowRight: "#BA9D7F",
    ribbonTailLeft: "#B59779",
    ribbonTailRight: "#9A7D61",
    ribbonFoldLeft: "#8A6F54",
    ribbonFoldRight: "#7A6047",
    ribbonKnot: "#9B7F62",
  },
  espresso: {
    id: "espresso",
    label: "Kraft Espresso",
    swatch: "#C6B19C",
    pleatLight: ["#E8DDD0", "#D5C3B0", "#BEA892"],
    pleatMid: ["#DCCBB9", "#C8B39D", "#B09982"],
    pleatShadow: ["#CBB7A3", "#B69F88", "#9D856E"],
    frontLeft: ["#EBE1D6", "#D9C7B4", "#C1AC96"],
    frontRight: ["#E1D3C4", "#CDB9A3", "#B59E87"],
    skirt: ["#B29B84", "#DFD0C0", "#D3C1AE", "#B7A089"],
    skirtCrease: "#98816B",
    ribbonName: "Ivory Grosgrain",
    ribbonStops: ["#C4B5A5", "#EFE8DF", "#E2D7CA", "#B3A290"],
    ribbonBowLeft: "#F1EAE2",
    ribbonBowRight: "#E4D9CC",
    ribbonTailLeft: "#DFD3C5",
    ribbonTailRight: "#C9BA9F",
    ribbonFoldLeft: "#B7A796",
    ribbonFoldRight: "#A49382",
    ribbonKnot: "#C8B9A8",
  },
};

export const WRAP_OPTIONS = Object.values(WRAP_PALETTES);

export function BouquetWrapDefs({ palette }: { palette: WrapPalette }) {
  return (
    <defs>
      <clipPath id="bouquet-blooms-clip">
        <path d="M-40 -60 H460 V212 C345 222, 298 238, 240 278 L180 278 C122 238, 75 222, -40 212 Z" />
      </clipPath>

      <filter id="soft-shadow" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow
          dx="0"
          dy="6"
          stdDeviation="6"
          floodColor="#342B2A"
          floodOpacity="0.16"
        />
      </filter>

      <linearGradient id="pleat-light" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={palette.pleatLight[0]} />
        <stop offset="65%" stopColor={palette.pleatLight[1]} />
        <stop offset="100%" stopColor={palette.pleatLight[2]} />
      </linearGradient>

      <linearGradient id="pleat-mid" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={palette.pleatMid[0]} />
        <stop offset="65%" stopColor={palette.pleatMid[1]} />
        <stop offset="100%" stopColor={palette.pleatMid[2]} />
      </linearGradient>

      <linearGradient id="pleat-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={palette.pleatShadow[0]} />
        <stop offset="70%" stopColor={palette.pleatShadow[1]} />
        <stop offset="100%" stopColor={palette.pleatShadow[2]} />
      </linearGradient>

      <linearGradient
        id="front-wrap-left"
        x1="65"
        y1="210"
        x2="210"
        y2="355"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor={palette.frontLeft[0]} />
        <stop offset="60%" stopColor={palette.frontLeft[1]} />
        <stop offset="100%" stopColor={palette.frontLeft[2]} />
      </linearGradient>

      <linearGradient
        id="front-wrap-right"
        x1="355"
        y1="210"
        x2="210"
        y2="355"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor={palette.frontRight[0]} />
        <stop offset="60%" stopColor={palette.frontRight[1]} />
        <stop offset="100%" stopColor={palette.frontRight[2]} />
      </linearGradient>

      <linearGradient
        id="skirt-grad"
        x1="150"
        y1="340"
        x2="270"
        y2="435"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor={palette.skirt[0]} />
        <stop offset="35%" stopColor={palette.skirt[1]} />
        <stop offset="65%" stopColor={palette.skirt[2]} />
        <stop offset="100%" stopColor={palette.skirt[3]} />
      </linearGradient>

      <linearGradient
        id="ribbon-grad"
        x1="175"
        y1="336"
        x2="245"
        y2="348"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor={palette.ribbonStops[0]} />
        <stop offset="35%" stopColor={palette.ribbonStops[1]} />
        <stop offset="65%" stopColor={palette.ribbonStops[2]} />
        <stop offset="100%" stopColor={palette.ribbonStops[3]} />
      </linearGradient>
    </defs>
  );
}

export function BouquetWrapBackCollar() {
  return (
    <>
      <ellipse
        cx="210"
        cy="438"
        rx="74"
        ry="10"
        fill="#342B2A"
        opacity="0.1"
      />
      <g filter="url(#soft-shadow)">
        <path
          d="M84 198 C94 180, 114 174, 134 184 L190 338 L142 310 C112 274, 90 232, 84 198 Z"
          fill="url(#pleat-shadow)"
        />
        <path
          d="M106 164 C122 148, 144 146, 162 162 L198 336 L152 306 C126 264, 110 210, 106 164 Z"
          fill="url(#pleat-light)"
        />
        <path
          d="M140 134 C158 120, 180 122, 194 138 L205 334 L170 294 C148 246, 140 182, 140 134 Z"
          fill="url(#pleat-mid)"
        />
        <path
          d="M180 118 C200 108, 220 108, 240 118 L210 334 Z"
          fill="url(#pleat-light)"
        />
        <path
          d="M280 134 C262 120, 240 122, 226 138 L215 334 L250 294 C272 246, 280 182, 280 134 Z"
          fill="url(#pleat-shadow)"
        />
        <path
          d="M314 164 C298 148, 276 146, 258 162 L222 336 L268 306 C294 264, 310 210, 314 164 Z"
          fill="url(#pleat-light)"
        />
        <path
          d="M336 198 C326 180, 306 174, 286 184 L230 338 L278 310 C308 274, 330 232, 336 198 Z"
          fill="url(#pleat-mid)"
        />
      </g>
    </>
  );
}

export function BouquetWrapFrontAndRibbon({
  palette,
}: {
  palette: WrapPalette;
}) {
  return (
    <>
      <g filter="url(#soft-shadow)">
        <path
          d="M94 198 C126 232, 166 262, 210 298 L184 342 C142 302, 108 262, 86 210 Z"
          fill="url(#front-wrap-left)"
        />
        <path
          d="M86 210 C112 256, 146 302, 180 340 L212 340 C176 292, 132 246, 94 198 Z"
          fill="url(#front-wrap-left)"
        />
        <path
          d="M334 210 C308 256, 274 302, 240 340 L198 340 C238 290, 286 244, 326 198 Z"
          fill="url(#front-wrap-right)"
        />
        <path
          d="M122 214 Q210 248 298 214 C278 268, 252 310, 240 342 L180 342 C168 310, 142 268, 122 214 Z"
          fill="url(#pleat-mid)"
        />
        <path
          d="M180 342 Q210 348 240 342 C256 378, 270 406, 278 428 C256 438, 232 436, 210 438 C188 436, 164 438, 142 428 C150 406, 164 378, 180 342 Z"
          fill="url(#skirt-grad)"
        />
        <path
          d="M190 346 C182 378, 170 408, 164 432 M210 348 L210 437 M230 346 C238 378, 250 408, 256 432"
          stroke={palette.skirtCrease}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
      </g>

      <g filter="url(#soft-shadow)">
        <path
          d="M174 334 Q210 343 246 334 L244 348 Q210 356 176 348 Z"
          fill="url(#ribbon-grad)"
        />
        <path
          d="M204 348 C192 374, 176 402, 158 428 L174 426 C188 402, 200 376, 210 350 Z"
          fill={palette.ribbonTailLeft}
        />
        <path
          d="M216 348 C228 374, 244 402, 262 428 L246 426 C232 402, 220 376, 210 350 Z"
          fill={palette.ribbonTailRight}
        />
        <path
          d="M206 342 C180 318, 154 328, 162 346 C170 362, 194 352, 206 342 Z"
          fill={palette.ribbonBowLeft}
        />
        <path
          d="M214 342 C240 318, 266 328, 258 346 C250 362, 226 352, 214 342 Z"
          fill={palette.ribbonBowRight}
        />
        <path
          d="M202 342 C188 334, 172 337, 176 345 C180 350, 192 347, 202 342 Z"
          fill={palette.ribbonFoldLeft}
          opacity="0.5"
        />
        <path
          d="M218 342 C232 334, 248 337, 244 345 C240 350, 228 347, 218 342 Z"
          fill={palette.ribbonFoldRight}
          opacity="0.5"
        />
        <ellipse cx="210" cy="342" rx="7.5" ry="6.2" fill={palette.ribbonKnot} />
        <ellipse
          cx="209"
          cy="340"
          rx="3.5"
          ry="2"
          fill="#FFFFFF"
          opacity="0.35"
        />
      </g>
    </>
  );
}
