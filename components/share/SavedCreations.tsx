"use client";

import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Calendar,
  ExternalLink,
  Mail,
  Pencil,
  Trash2,
} from "lucide-react";
import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import { generateComposition } from "@/lib/bouquet-engine";
import { WRAP_PALETTES } from "@/components/bouquet/BouquetWrap";
import { SavedCreation } from "@/types/creation";

interface SavedCreationsProps {
  creations: SavedCreation[];
  activeCreationId: string | null;
  onOpen: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function BouquetMiniThumbnail({ creation }: { creation: SavedCreation }) {
  const composition = useMemo(
    () =>
      generateComposition({
        flowers: creation.flowers,
        greenery: creation.greenery,
        shape: creation.shape,
        seed: creation.compositionSeed,
      }),
    [
      creation.flowers,
      creation.greenery,
      creation.shape,
      creation.compositionSeed,
    ]
  );

  const wrapPalette =
    WRAP_PALETTES[creation.wrapColor] ?? WRAP_PALETTES.linen;

  return (
    <svg
      viewBox={`0 -24 ${composition.bounds.width} ${composition.bounds.height + 24}`}
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Simple wrap cone silhouette for thumbnail */}
      <path
        d="M112 204 L210 170 L308 204 L242 404 L178 404 Z"
        fill={wrapPalette.pleatMid[0]}
        stroke={wrapPalette.skirtCrease}
        strokeWidth="2"
      />
      {composition.elements.map((el) => (
        <g
          key={el.id}
          transform={`translate(${el.x}, ${el.y}) rotate(${el.rotation}) scale(${el.scale})`}
        >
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
      ))}
      <path
        d="M126 220 L210 250 L294 220 L242 404 L178 404 Z"
        fill={wrapPalette.frontLeft[0]}
        fillOpacity="0.92"
        stroke={wrapPalette.skirtCrease}
        strokeWidth="2"
      />
      <rect
        x="176"
        y="314"
        width="68"
        height="14"
        rx="4"
        fill={wrapPalette.ribbonKnot}
      />
    </svg>
  );
}

export function SavedCreations({
  creations,
  activeCreationId,
  onOpen,
  onEdit,
  onDelete,
}: SavedCreationsProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (creations.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D8CDC3] bg-[#F5EEE8]/50 px-6 py-10 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DDD5] bg-[#FBF8F3] text-[#8B7D78]">
          <Bookmark className="h-5 w-5" aria-hidden="true" />
        </div>
        <h4 className="mt-3 font-serif text-lg font-medium text-[#342B2A]">
          No saved creations yet
        </h4>
        <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-[#8B7D78]">
          Save your current bouquet above to keep a local keepsake you can
          reopen, edit, or download anytime.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {creations.map((item) => {
        const shapeMeta =
          BOUQUET_SHAPES.find((s) => s.id === item.shape) ?? BOUQUET_SHAPES[0];
        const totalBlooms = item.flowers.reduce((sum, f) => sum + f.quantity, 0);
        const formattedDate = new Date(item.createdAt).toLocaleDateString(
          "en-US",
          {
            month: "short",
            day: "numeric",
            year: "numeric",
          }
        );
        const isActive = item.id === activeCreationId;
        const isConfirming = confirmDeleteId === item.id;

        return (
          <article
            key={item.id}
            className={`flex flex-col justify-between rounded-2xl border p-4 transition-all ${
              isActive
                ? "border-[#B86F78] bg-[#F2DADA]/20 ring-1 ring-[#B86F78]/20"
                : "border-[#E6DDD5] bg-[#FBF8F3]"
            }`}
          >
            <div className="flex gap-3.5">
              {/* Thumbnail */}
              <div className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E6DDD5] bg-[#F5EEE8] p-1">
                <BouquetMiniThumbnail creation={item} />
              </div>

              {/* Meta */}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="truncate font-serif text-base font-semibold text-[#342B2A]">
                    {item.name}
                  </h4>
                  {isActive && (
                    <span className="shrink-0 rounded-full bg-[#B86F78]/15 px-2 py-0.5 text-[10px] font-semibold text-[#B86F78]">
                      Active
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs font-medium text-[#71866E]">
                  {shapeMeta.name} · {totalBlooms}{" "}
                  {totalBlooms === 1 ? "bloom" : "blooms"}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8B7D78]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {formattedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3 w-3" aria-hidden="true" />
                    {item.cardSkipped ? "No card" : "Includes card"}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            {isConfirming ? (
              <div
                role="alertdialog"
                aria-label={`Confirm deleting ${item.name}`}
                className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#B86F78]/35 bg-[#F2DADA]/35 px-3 py-2"
              >
                <span className="text-[11px] font-medium text-[#342B2A]">
                  Delete this keepsake?
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="rounded-lg border border-[#D8CDC3] bg-[#FBF8F3] px-2.5 py-1 text-[11px] font-medium text-[#342B2A] hover:bg-[#F5EEE8] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDeleteId(null);
                      onDelete(item.id);
                    }}
                    className="rounded-lg bg-[#9E4E58] px-2.5 py-1 text-[11px] font-medium text-[#FBF8F3] hover:bg-[#843B45] cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6DDD5] pt-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpen(item.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#342B2A] px-3 py-1.5 text-xs font-medium text-[#FBF8F3] transition-colors hover:bg-[#B86F78] cursor-pointer"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    <span>Open</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(item.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CDC3] bg-[#FBF8F3] px-3 py-1.5 text-xs font-medium text-[#342B2A] transition-colors hover:border-[#B86F78] hover:bg-[#F5EEE8] cursor-pointer"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="inline-flex items-center gap-1 rounded-full p-1.5 text-[#8B7D78] transition-colors hover:bg-[#F2DADA]/45 hover:text-[#9E4E58] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
