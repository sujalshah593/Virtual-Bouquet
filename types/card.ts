export type CardTemplateId =
  | "minimal-botanical"
  | "romantic-floral"
  | "vintage-garden"
  | "modern-editorial"
  | "watercolor-garden"
  | "celebration";

export type CardFontStyle = "serif" | "sans" | "script";

export type CardColorTheme =
  | "blush"
  | "sage"
  | "ivory"
  | "lavender"
  | "peach"
  | "classic-cream";

export interface GreetingCard {
  templateId: CardTemplateId;
  recipientName: string;
  message: string;
  senderName: string;
  fontStyle: CardFontStyle;
  colorTheme: CardColorTheme;
}

export interface CardTemplateMeta {
  id: CardTemplateId;
  name: string;
  subtitle: string;
}

export interface CardColorPalette {
  id: CardColorTheme;
  name: string;
  swatch: string;
  paperBg: string;
  accentBg: string;
  border: string;
  textPrimary: string;
  textMuted: string;
  floralPrimary: string;
  floralSecondary: string;
  stem: string;
}

export interface CardFontOption {
  id: CardFontStyle;
  name: string;
  sample: string;
  className: string;
}
