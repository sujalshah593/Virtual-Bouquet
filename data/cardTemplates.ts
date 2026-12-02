import {
  CardColorPalette,
  CardFontOption,
  CardTemplateMeta,
  GreetingCard,
} from "@/types/card";

export const CARD_NAME_MAX_LENGTH = 48;
export const CARD_MESSAGE_MAX_LENGTH = 260;

export const DEFAULT_GREETING_CARD: GreetingCard = {
  templateId: "minimal-botanical",
  recipientName: "",
  message: "",
  senderName: "",
  fontStyle: "serif",
  colorTheme: "classic-cream",
};

export const CARD_TEMPLATES: CardTemplateMeta[] = [
  {
    id: "minimal-botanical",
    name: "Minimal Botanical",
    subtitle: "Fine-line sprig & airy margins",
  },
  {
    id: "romantic-floral",
    name: "Romantic Floral",
    subtitle: "Delicate blooms & arched frame",
  },
  {
    id: "vintage-garden",
    name: "Vintage Garden",
    subtitle: "Double-rule stationery border",
  },
  {
    id: "modern-editorial",
    name: "Modern Editorial",
    subtitle: "Crisp layout & asymmetric rule",
  },
  {
    id: "watercolor-garden",
    name: "Watercolor Garden",
    subtitle: "Soft layered botanical washes",
  },
  {
    id: "celebration",
    name: "Celebration",
    subtitle: "Festive sprigs & cheerful accents",
  },
];

export const CARD_COLOR_PALETTES: CardColorPalette[] = [
  {
    id: "classic-cream",
    name: "Classic Cream",
    swatch: "#F5EEE4",
    paperBg: "#FBF7F0",
    accentBg: "#F2E9DC",
    border: "#DDD0C0",
    textPrimary: "#342B2A",
    textMuted: "#7E706A",
    floralPrimary: "#B86F78",
    floralSecondary: "#DFB2B6",
    stem: "#6D826A",
  },
  {
    id: "blush",
    name: "Blush",
    swatch: "#F2DADA",
    paperBg: "#FDF6F6",
    accentBg: "#F7E5E5",
    border: "#E6C7C9",
    textPrimary: "#3B282A",
    textMuted: "#87696C",
    floralPrimary: "#B4646E",
    floralSecondary: "#E8B8BE",
    stem: "#71866E",
  },
  {
    id: "sage",
    name: "Sage",
    swatch: "#DCE5DA",
    paperBg: "#F6F9F5",
    accentBg: "#E6EFE4",
    border: "#C7D5C4",
    textPrimary: "#2A3529",
    textMuted: "#667864",
    floralPrimary: "#6A8267",
    floralSecondary: "#B6C9B3",
    stem: "#4F664C",
  },
  {
    id: "ivory",
    name: "Ivory",
    swatch: "#FAF8F4",
    paperBg: "#FFFFFF",
    accentBg: "#F7F4EE",
    border: "#E5DFD5",
    textPrimary: "#2E2827",
    textMuted: "#837873",
    floralPrimary: "#A87B7E",
    floralSecondary: "#DEC5C6",
    stem: "#758572",
  },
  {
    id: "lavender",
    name: "Lavender",
    swatch: "#E7E0F0",
    paperBg: "#FAF8FD",
    accentBg: "#EFEAF7",
    border: "#D5CBE6",
    textPrimary: "#2F293B",
    textMuted: "#736A85",
    floralPrimary: "#8B74A8",
    floralSecondary: "#CBBCE0",
    stem: "#6C7E6E",
  },
  {
    id: "peach",
    name: "Peach",
    swatch: "#F6DFD2",
    paperBg: "#FFF9F5",
    accentBg: "#FCECE2",
    border: "#EBCFC0",
    textPrimary: "#3D2B24",
    textMuted: "#8A6D62",
    floralPrimary: "#C97D63",
    floralSecondary: "#F0BCA8",
    stem: "#73866B",
  },
];

export const CARD_FONT_OPTIONS: CardFontOption[] = [
  {
    id: "serif",
    name: "Elegant Serif",
    sample: "Aa",
    className: "font-serif",
  },
  {
    id: "sans",
    name: "Modern Sans",
    sample: "Aa",
    className: "font-sans",
  },
  {
    id: "script",
    name: "Handwritten",
    sample: "Aa",
    className: "font-[family-name:var(--font-script)]",
  },
];

export function isCardCustomized(card: GreetingCard): boolean {
  return (
    card.recipientName.trim().length > 0 ||
    card.message.trim().length > 0 ||
    card.senderName.trim().length > 0 ||
    card.templateId !== DEFAULT_GREETING_CARD.templateId ||
    card.fontStyle !== DEFAULT_GREETING_CARD.fontStyle ||
    card.colorTheme !== DEFAULT_GREETING_CARD.colorTheme
  );
}
