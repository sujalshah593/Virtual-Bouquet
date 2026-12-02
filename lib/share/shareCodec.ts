import { DEFAULT_GREETING_CARD } from "@/data/cardTemplates";
import { BouquetShapeId } from "@/types/bouquet";
import { GreetingCard } from "@/types/card";
import { WrapColorId } from "@/types/creation";
import { SelectedFlowerItem } from "@/types/flower";
import { SelectedGreeneryItem } from "@/types/greenery";

export interface SharePayload {
  flowers: SelectedFlowerItem[];
  greenery: SelectedGreeneryItem[];
  shape: BouquetShapeId;
  wrapColor: WrapColorId;
  compositionSeed: number;
  greetingCard: GreetingCard;
  cardSkipped: boolean;
}

interface CompactSharePayload {
  v: 1;
  f: Array<[string, number, string]>;
  g: Array<[string, number, string]>;
  s: BouquetShapeId;
  w: WrapColorId;
  r: number;
  k?: 1;
  c?: {
    t: GreetingCard["templateId"];
    rn: string;
    m: string;
    sn: string;
    fs: GreetingCard["fontStyle"];
    ct: GreetingCard["colorTheme"];
  };
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const base64 = padded + "=".repeat(padLen);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function encodeSharePayload(payload: SharePayload): string {
  const compact: CompactSharePayload = {
    v: 1,
    f: payload.flowers.map((item) => [
      item.flowerId,
      item.quantity,
      item.selectedColor,
    ]),
    g: payload.greenery.map((item) => [
      item.greeneryId,
      item.quantity,
      item.selectedColor,
    ]),
    s: payload.shape,
    w: payload.wrapColor,
    r: payload.compositionSeed,
  };

  if (payload.cardSkipped) {
    compact.k = 1;
  } else {
    compact.c = {
      t: payload.greetingCard.templateId,
      rn: payload.greetingCard.recipientName,
      m: payload.greetingCard.message,
      sn: payload.greetingCard.senderName,
      fs: payload.greetingCard.fontStyle,
      ct: payload.greetingCard.colorTheme,
    };
  }

  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  return toBase64Url(bytes);
}

export function decodeSharePayload(encoded: string): SharePayload | null {
  try {
    if (!encoded || encoded.trim().length === 0) return null;
    const bytes = fromBase64Url(encoded.trim());
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<CompactSharePayload>;

    if (parsed.v !== 1 || !Array.isArray(parsed.f)) {
      return null;
    }

    const flowers: SelectedFlowerItem[] = parsed.f
      .filter(
        (entry): entry is [string, number, string] =>
          Array.isArray(entry) &&
          typeof entry[0] === "string" &&
          typeof entry[1] === "number" &&
          typeof entry[2] === "string"
      )
      .map(([flowerId, quantity, selectedColor]) => ({
        flowerId,
        quantity,
        selectedColor,
      }));

    if (flowers.length === 0) return null;

    const greenery: SelectedGreeneryItem[] = Array.isArray(parsed.g)
      ? parsed.g
          .filter(
            (entry): entry is [string, number, string] =>
              Array.isArray(entry) &&
              typeof entry[0] === "string" &&
              typeof entry[1] === "number" &&
              typeof entry[2] === "string"
          )
          .map(([greeneryId, quantity, selectedColor]) => ({
            greeneryId,
            quantity,
            selectedColor,
          }))
      : [];

    const cardSkipped = parsed.k === 1;
    const greetingCard: GreetingCard = parsed.c
      ? {
          templateId: parsed.c.t ?? DEFAULT_GREETING_CARD.templateId,
          recipientName: parsed.c.rn ?? "",
          message: parsed.c.m ?? "",
          senderName: parsed.c.sn ?? "",
          fontStyle: parsed.c.fs ?? DEFAULT_GREETING_CARD.fontStyle,
          colorTheme: parsed.c.ct ?? DEFAULT_GREETING_CARD.colorTheme,
        }
      : { ...DEFAULT_GREETING_CARD };

    return {
      flowers,
      greenery,
      shape: parsed.s ?? "round",
      wrapColor: parsed.w ?? "linen",
      compositionSeed:
        typeof parsed.r === "number" && Number.isFinite(parsed.r)
          ? parsed.r
          : 1,
      greetingCard,
      cardSkipped,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(
  origin: string,
  payload: SharePayload
): string {
  const token = encodeSharePayload(payload);
  return `${origin.replace(/\/$/, "")}/share?d=${token}`;
}
