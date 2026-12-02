"use client";

import React from "react";
import { BouquetShapeId } from "@/types/bouquet";

interface BouquetShapeIllustrationProps {
  shapeId: BouquetShapeId;
  active?: boolean;
  className?: string;
}

export function BouquetShapeIllustration({
  shapeId,
  active = false,
  className = "w-full h-full",
}: BouquetShapeIllustrationProps) {
  const bloomFill = active ? "#D9949D" : "#E5BAC0";
  const bloomLight = active ? "#F2DADA" : "#F5E5E7";
  const sage = active ? "#71866E" : "#8FA18C";
  const wrap = active ? "#EFE4D7" : "#F5EEE8";
  const stroke = "#4A3B39";

  const renderShape = () => {
    switch (shapeId) {
      case "round":
        return (
          <g>
            {/* Classic symmetrical dome */}
            <path d="M36 62 L64 62 L56 102 L44 102 Z" fill={wrap} stroke={stroke} strokeOpacity="0.3" />
            <circle cx="50" cy="40" r="26" fill={sage} opacity="0.22" />
            <circle cx="34" cy="44" r="10" fill={bloomLight} />
            <circle cx="66" cy="44" r="10" fill={bloomLight} />
            <circle cx="50" cy="26" r="11" fill={bloomLight} />
            <circle cx="40" cy="36" r="11" fill={bloomFill} />
            <circle cx="60" cy="36" r="11" fill={bloomFill} />
            <circle cx="50" cy="46" r="12" fill={bloomFill} />
            <circle cx="50" cy="37" r="9" fill="#B86F78" opacity="0.85" />
          </g>
        );

      case "hand-tied":
        return (
          <g>
            {/* Natural gathered stems visible below tie */}
            <g stroke={sage} strokeWidth="2.4" strokeLinecap="round">
              <line x1="42" y1="62" x2="36" y2="106" />
              <line x1="47" y1="62" x2="45" y2="108" />
              <line x1="53" y1="62" x2="55" y2="108" />
              <line x1="58" y1="62" x2="64" y2="106" />
            </g>
            {/* Ribbon tie at waist */}
            <rect x="40" y="69" width="20" height="5" rx="2.5" fill="#B86F78" />
            {/* Organic gathered blooms */}
            <ellipse cx="30" cy="44" rx="7" ry="12" transform="rotate(-24 30 44)" fill={sage} opacity="0.7" />
            <ellipse cx="70" cy="44" rx="7" ry="12" transform="rotate(24 70 44)" fill={sage} opacity="0.7" />
            <circle cx="35" cy="42" r="10" fill={bloomLight} />
            <circle cx="65" cy="42" r="10" fill={bloomLight} />
            <circle cx="50" cy="30" r="11" fill={bloomFill} />
            <circle cx="43" cy="48" r="10" fill={bloomFill} />
            <circle cx="57" cy="48" r="10" fill={bloomFill} />
          </g>
        );

      case "cascading":
        return (
          <g>
            {/* Flowing waterfall silhouette */}
            <path d="M35 58 L65 58 L56 96 L44 96 Z" fill={wrap} stroke={stroke} strokeOpacity="0.3" />
            {/* Trailing foliage & blooms downward */}
            <path d="M48 48 C44 68, 40 86, 34 106" stroke={sage} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M54 50 C58 70, 60 88, 56 106" stroke={sage} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="50" cy="28" r="12" fill={bloomFill} />
            <circle cx="36" cy="38" r="10" fill={bloomLight} />
            <circle cx="64" cy="38" r="10" fill={bloomLight} />
            <circle cx="50" cy="46" r="11" fill="#B86F78" opacity="0.85" />
            <circle cx="45" cy="64" r="8.5" fill={bloomFill} />
            <circle cx="54" cy="78" r="7" fill={bloomLight} />
            <circle cx="42" cy="90" r="5.5" fill={bloomFill} />
            <circle cx="52" cy="100" r="4.2" fill={bloomLight} />
          </g>
        );

      case "compact":
        return (
          <g>
            {/* Tight, structured petite posy */}
            <path d="M38 64 L62 64 L55 100 L45 100 Z" fill={wrap} stroke={stroke} strokeOpacity="0.3" />
            <rect x="42" y="70" width="16" height="4.5" rx="2" fill="#B86F78" />
            <circle cx="50" cy="44" r="19" fill={sage} opacity="0.25" />
            <circle cx="40" cy="44" r="9" fill={bloomFill} />
            <circle cx="60" cy="44" r="9" fill={bloomFill} />
            <circle cx="50" cy="34" r="9" fill={bloomLight} />
            <circle cx="50" cy="52" r="9" fill={bloomLight} />
            <circle cx="50" cy="43" r="8" fill="#B86F78" opacity="0.9" />
          </g>
        );

      case "wildflower":
        return (
          <g>
            {/* Loose meadow-picked heights */}
            <path d="M37 64 L63 64 L56 102 L44 102 Z" fill={wrap} stroke={stroke} strokeOpacity="0.3" />
            <g stroke={sage} strokeWidth="1.8" strokeLinecap="round">
              <line x1="50" y1="64" x2="30" y2="24" />
              <line x1="50" y1="64" x2="46" y2="14" />
              <line x1="50" y1="64" x2="62" y2="20" />
              <line x1="50" y1="64" x2="74" y2="34" />
              <line x1="50" y1="64" x2="24" y2="42" />
            </g>
            <circle cx="46" cy="16" r="6.5" fill={bloomFill} />
            <circle cx="30" cy="25" r="7" fill={bloomLight} />
            <circle cx="62" cy="21" r="6" fill={bloomLight} />
            <circle cx="74" cy="35" r="7.5" fill={bloomFill} />
            <circle cx="24" cy="43" r="6.5" fill={bloomFill} />
            <circle cx="52" cy="42" r="10" fill="#B86F78" opacity="0.85" />
            <circle cx="38" cy="50" r="8" fill={bloomLight} />
          </g>
        );

      case "asymmetrical":
      default:
        return (
          <g>
            {/* Modern sculptural uneven balance */}
            <path d="M36 64 L64 64 L56 102 L44 102 Z" fill={wrap} stroke={stroke} strokeOpacity="0.3" />
            <path d="M46 64 C36 46, 26 30, 22 14" stroke={sage} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M54 64 C66 56, 76 50, 82 44" stroke={sage} strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="26" cy="22" r="8" fill={bloomLight} />
            <circle cx="36" cy="34" r="10.5" fill={bloomFill} />
            <circle cx="50" cy="44" r="12" fill="#B86F78" opacity="0.85" />
            <circle cx="66" cy="48" r="9.5" fill={bloomFill} />
            <circle cx="76" cy="52" r="6.5" fill={bloomLight} />
            <circle cx="42" cy="54" r="8" fill={bloomLight} />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 100 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderShape()}
    </svg>
  );
}
