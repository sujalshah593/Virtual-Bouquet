"use client";

import { BOUQUET_SHAPES } from "@/data/bouquetShapes";
import {
  CARD_COLOR_PALETTES,
  DEFAULT_GREETING_CARD,
} from "@/data/cardTemplates";
import { WRAP_PALETTES } from "@/components/bouquet/BouquetWrap";
import { BouquetShapeId } from "@/types/bouquet";
import { GreetingCard } from "@/types/card";
import { WrapColorId } from "@/types/creation";

export interface ExportResult {
  blob: Blob;
  filename: string;
  width: number;
  height: number;
}

const imageBitmapCache = new Map<string, Promise<HTMLImageElement>>();

function loadImageElement(src: string): Promise<HTMLImageElement> {
  const cached = imageBitmapCache.get(src);
  if (cached) return cached;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error(`Failed to load image asset: ${src}`));
    img.src = src;
  });

  imageBitmapCache.set(src, promise);
  return promise;
}

const filteredDataUrlCache = new Map<string, string>();

async function rasterizeAssetWithFilter(
  href: string,
  filterCss: string
): Promise<string> {
  const cacheKey = `${href}::${filterCss}`;
  const cached = filteredDataUrlCache.get(cacheKey);
  if (cached) return cached;

  const img = await loadImageElement(href);
  const w = img.naturalWidth || 256;
  const h = img.naturalHeight || 256;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context for asset.");
  }

  if (filterCss && filterCss !== "none") {
    ctx.filter = filterCss;
  }
  ctx.drawImage(img, 0, 0, w, h);

  const dataUrl = canvas.toDataURL("image/png");
  filteredDataUrlCache.set(cacheKey, dataUrl);
  return dataUrl;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Canvas PNG export produced an empty file."));
          return;
        }
        resolve(blob);
      },
      "image/png",
      1.0
    );
  });
}

async function svgElementToCanvas(
  svgElement: SVGSVGElement,
  targetWidth: number,
  targetHeight: number
): Promise<HTMLCanvasElement> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;

  // Remove any debug or UI-only overlays marked for export exclusion
  clone
    .querySelectorAll('[data-export-ignore="true"]')
    .forEach((node) => node.remove());

  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  clone.setAttribute("width", String(targetWidth));
  clone.setAttribute("height", String(targetHeight));

  // Inline all <image> assets as pre-filtered PNG data URLs so SVG-as-image
  // renders every flower & greenery stem accurately without CORS/filter loss.
  const imageNodes = Array.from(clone.querySelectorAll("image"));
  await Promise.all(
    imageNodes.map(async (node) => {
      const href =
        node.getAttribute("href") ||
        node.getAttributeNS("http://www.w3.org/1999/xlink", "href");
      if (!href) return;

      const filterCss = node.style.filter || "";
      const resolvedUrl = href.startsWith("data:")
        ? href
        : await rasterizeAssetWithFilter(href, filterCss);

      node.setAttribute("href", resolvedUrl);
      node.removeAttributeNS("http://www.w3.org/1999/xlink", "href");
      if (filterCss) {
        node.style.filter = "";
      }
    })
  );

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(clone);
  const svgBlob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const svgImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () =>
        reject(new Error("Could not render bouquet SVG to image."));
      img.src = svgUrl;
    });

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not initialize 2D canvas context.");
    }

    ctx.drawImage(svgImg, 0, 0, targetWidth, targetHeight);
    return canvas;
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

function getResolvedFonts(): {
  serif: string;
  sans: string;
  script: string;
} {
  if (typeof window === "undefined") {
    return {
      serif: "Georgia, serif",
      sans: "system-ui, sans-serif",
      script: "cursive",
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const bodyFont = getComputedStyle(document.body).fontFamily;
  const playfairVar = styles.getPropertyValue("--font-playfair").trim();
  const dmSansVar = styles.getPropertyValue("--font-dm-sans").trim();

  return {
    serif: playfairVar
      ? `${playfairVar}, Georgia, serif`
      : `"Playfair Display", Georgia, serif`,
    sans: dmSansVar
      ? `${dmSansVar}, system-ui, sans-serif`
      : bodyFont || `"DM Sans", system-ui, sans-serif`,
    script: `"Segoe Script", "Apple Chancery", "Lucida Handwriting", "Brush Script MT", cursive`,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split("\n");
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    if (paragraph.trim() === "") {
      lines.push("");
      continue;
    }
    const words = paragraph.split(/\s+/);
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

async function renderGreetingCardCanvas(
  card: GreetingCard,
  cardArtworkSvg?: SVGSVGElement | null,
  scale = 3
): Promise<HTMLCanvasElement> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const baseW = 344;
  const baseH = 430;
  const pad = 20; // Room for peeking envelope + soft drop shadow
  const canvasW = (baseW + pad * 2) * scale;
  const canvasH = (baseH + pad * 2) * scale;

  const canvas = document.createElement("canvas");
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context for greeting card.");
  }

  ctx.scale(scale, scale);

  const palette =
    CARD_COLOR_PALETTES.find((p) => p.id === card.colorTheme) ??
    CARD_COLOR_PALETTES[0];
  const fonts = getResolvedFonts();
  const isEditorial = card.templateId === "modern-editorial";
  const isScript = card.fontStyle === "script";
  const bodyFontFamily =
    card.fontStyle === "sans"
      ? fonts.sans
      : card.fontStyle === "script"
        ? fonts.script
        : fonts.serif;

  const cardX = pad;
  const cardY = pad;

  // Peeking backing envelope
  ctx.save();
  ctx.translate(cardX + baseW / 2 + 6, cardY + baseH / 2 + 8);
  ctx.rotate((2.2 * Math.PI) / 180);
  ctx.shadowColor = "rgba(52, 43, 42, 0.12)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  drawRoundedRect(ctx, -baseW / 2, -baseH / 2, baseW, baseH, 12);
  ctx.fillStyle = palette.accentBg;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // Main card shadow & paper background
  ctx.save();
  ctx.shadowColor = "rgba(52, 43, 42, 0.14)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, cardX, cardY, baseW, baseH, 12);
  ctx.fillStyle = palette.paperBg;
  ctx.fill();
  ctx.restore();

  // Clip to card interior for lighting & artwork
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, baseW, baseH, 12);
  ctx.clip();

  // Warm directional lighting
  const sheen = ctx.createLinearGradient(cardX, cardY, cardX + baseW, cardY + baseH);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  sheen.addColorStop(0.42, "rgba(255, 255, 255, 0)");
  sheen.addColorStop(1, "rgba(52, 43, 42, 0.035)");
  ctx.fillStyle = sheen;
  ctx.fillRect(cardX, cardY, baseW, baseH);

  // Template SVG artwork
  if (cardArtworkSvg) {
    const artCanvas = await svgElementToCanvas(
      cardArtworkSvg,
      baseW * scale,
      baseH * scale
    );
    ctx.drawImage(artCanvas, cardX, cardY, baseW, baseH);
  }

  ctx.restore();

  // Card border
  drawRoundedRect(ctx, cardX, cardY, baseW, baseH, 12);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Typography
  const contentX = isEditorial ? cardX + 36 : cardX + baseW / 2;
  ctx.textAlign = isEditorial ? "left" : "center";
  ctx.textBaseline = "alphabetic";

  // Header label
  ctx.font = `600 10px ${fonts.sans}`;
  ctx.fillStyle = palette.textMuted;
  const headerText = isEditorial
    ? "PETAL & STEM  ·  NOTE"
    : "A  N O T E  F O R  Y O U";
  ctx.fillText(headerText, contentX, cardY + (isEditorial ? 48 : 74));

  if (!isEditorial) {
    ctx.fillStyle = palette.border;
    ctx.fillRect(cardX + baseW / 2 - 20, cardY + 84, 40, 1);
  }

  // Recipient & Message block
  const recipientDisplay = card.recipientName.trim() || "Clara";
  const messageDisplay =
    card.message.trim() ||
    "Wishing you a day filled with quiet joy, warm sunlight, and fresh blooms.";
  const senderDisplay = card.senderName.trim() || "With love, Maya";

  const recipientSize = isScript ? 25 : 17;
  const messageSize = isScript ? 21 : 15;
  const lineHeight = isScript ? 27 : 22;
  const maxTextWidth = baseW - 76;

  ctx.font = `400 ${messageSize}px ${bodyFontFamily}`;
  const wrappedLines = wrapTextLines(ctx, messageDisplay, maxTextWidth);
  const totalBlockHeight = 28 + wrappedLines.length * lineHeight;
  const startY = cardY + baseH / 2 - totalBlockHeight / 2 + 12;

  ctx.font = `500 ${recipientSize}px ${bodyFontFamily}`;
  ctx.fillStyle = palette.textPrimary;
  ctx.globalAlpha = card.recipientName.trim() ? 1 : 0.5;
  ctx.fillText(`Dear ${recipientDisplay},`, contentX, startY);

  ctx.font = `400 ${messageSize}px ${bodyFontFamily}`;
  ctx.globalAlpha = card.message.trim() ? 0.92 : 0.45;
  wrappedLines.forEach((line, idx) => {
    ctx.fillText(line, contentX, startY + 28 + idx * lineHeight);
  });

  // Sender sign-off
  ctx.font = `italic 500 ${isScript ? 20 : 15}px ${bodyFontFamily}`;
  ctx.fillStyle = palette.textMuted;
  ctx.globalAlpha = card.senderName.trim() ? 0.95 : 0.55;
  ctx.fillText(senderDisplay, contentX, cardY + baseH - 48);
  ctx.globalAlpha = 1;

  return canvas;
}

export async function exportBouquetToPng(
  svgElement: SVGSVGElement,
  shapeName = "bouquet"
): Promise<ExportResult> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1260;
  const height = 1482;
  const canvas = await svgElementToCanvas(svgElement, width, height);
  const blob = await canvasToPngBlob(canvas);
  const slug = shapeName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return {
    blob,
    filename: `petal-and-stem-${slug}-bouquet.png`,
    width,
    height,
  };
}

export async function exportGreetingCardToPng(
  card: GreetingCard,
  cardArtworkSvg?: SVGSVGElement | null
): Promise<ExportResult> {
  const canvas = await renderGreetingCardCanvas(card, cardArtworkSvg, 3);
  const blob = await canvasToPngBlob(canvas);
  const recipientSlug = card.recipientName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  return {
    blob,
    filename: recipientSlug
      ? `petal-and-stem-card-for-${recipientSlug}.png`
      : "petal-and-stem-greeting-card.png",
    width: canvas.width,
    height: canvas.height,
  };
}

export interface CompleteCreationExportInput {
  bouquetSvg: SVGSVGElement;
  cardArtworkSvg?: SVGSVGElement | null;
  greetingCard: GreetingCard;
  cardSkipped: boolean;
  shapeId: BouquetShapeId;
  wrapColor: WrapColorId;
  totalFlowers: number;
  totalGreenery: number;
}

export async function exportCompleteCreationToPng(
  input: CompleteCreationExportInput
): Promise<ExportResult> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const fonts = getResolvedFonts();
  const includeCard = !input.cardSkipped;
  const width = includeCard ? 2000 : 1280;
  const height = includeCard ? 1320 : 1560;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context.");
  }

  // Warm ivory editorial background
  ctx.fillStyle = "#FBF8F3";
  ctx.fillRect(0, 0, width, height);

  // Outer & inner stationery rules
  ctx.strokeStyle = "#E6DDD5";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 36, 36, width - 72, height - 72, 28);
  ctx.stroke();

  ctx.strokeStyle = "#EFE6DC";
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, 50, 50, width - 100, height - 100, 20);
  ctx.stroke();

  // Header branding
  ctx.textAlign = "center";
  ctx.fillStyle = "#8B7D78";
  ctx.font = `600 18px ${fonts.sans}`;
  ctx.fillText("P E T A L  &  S T E M   ·   D I G I T A L  K E E P S A K E", width / 2, 110);

  ctx.fillStyle = "#E6DDD5";
  ctx.fillRect(width / 2 - 48, 132, 96, 2);

  // Render high-res bouquet
  const bouquetCanvas = await svgElementToCanvas(input.bouquetSvg, 1050, 1235);

  if (includeCard) {
    // Landscape split: Bouquet left, Greeting card right
    const bW = 790;
    const bH = Math.round((790 * 1235) / 1050);
    const bX = 115;
    const bY = Math.round((height - bH) / 2) + 16;

    // Soft radial backdrop behind bouquet
    const glow = ctx.createRadialGradient(
      bX + bW / 2,
      bY + bH / 2,
      40,
      bX + bW / 2,
      bY + bH / 2,
      380
    );
    glow.addColorStop(0, "rgba(245, 238, 232, 0.95)");
    glow.addColorStop(1, "rgba(251, 248, 243, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(bX - 40, bY - 40, bW + 80, bH + 80);

    ctx.drawImage(bouquetCanvas, bX, bY, bW, bH);

    // Render high-res greeting card
    const cardCanvas = await renderGreetingCardCanvas(
      input.greetingCard ?? DEFAULT_GREETING_CARD,
      input.cardArtworkSvg,
      2.2
    );
    const cW = cardCanvas.width;
    const cH = cardCanvas.height;
    const cX = width - cW - 130;
    const cY = Math.round((height - cH) / 2) + 10;
    ctx.drawImage(cardCanvas, cX, cY, cW, cH);
  } else {
    // Portrait centered bouquet
    const bW = 880;
    const bH = Math.round((880 * 1235) / 1050);
    const bX = Math.round((width - bW) / 2);
    const bY = 175;
    ctx.drawImage(bouquetCanvas, bX, bY, bW, bH);
  }

  // Footer caption
  const shapeMeta =
    BOUQUET_SHAPES.find((s) => s.id === input.shapeId) ?? BOUQUET_SHAPES[0];
  const wrapMeta = WRAP_PALETTES[input.wrapColor] ?? WRAP_PALETTES.linen;
  const stemSummary = `${input.totalFlowers} ${
    input.totalFlowers === 1 ? "bloom" : "blooms"
  }${input.totalGreenery > 0 ? ` · ${input.totalGreenery} foliage` : ""}`;

  ctx.textAlign = "center";
  ctx.fillStyle = "#342B2A";
  ctx.font = `italic 500 26px ${fonts.serif}`;
  const recipient = input.greetingCard.recipientName.trim();
  const titleLine =
    includeCard && recipient
      ? `Arranged for ${recipient}`
      : `${shapeMeta.name} Bouquet`;
  ctx.fillText(titleLine, width / 2, height - 118);

  ctx.fillStyle = "#8B7D78";
  ctx.font = `500 17px ${fonts.sans}`;
  ctx.fillText(
    `${shapeMeta.name} Silhouette  ·  ${stemSummary}  ·  ${wrapMeta.label} & ${wrapMeta.ribbonName}`,
    width / 2,
    height - 84
  );

  const blob = await canvasToPngBlob(canvas);
  return {
    blob,
    filename: "petal-and-stem-complete-creation.png",
    width,
    height,
  };
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
