export const LOCALES = ["en", "pt", "es", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Record<Locale, string>;

export const CATEGORIES = [
  "bodies",
  "decals",
  "wheels",
  "boosts",
  "trails",
  "goal-explosions",
] as const;

export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export const RARITIES = [
  "base",
  "sport",
  "special",
  "deluxe",
  "import",
  "exotic",
  "black-market",
  "luxury",
  "premium",
  "legacy",
] as const;

export type Rarity = (typeof RARITIES)[number];

export const HITBOXES = [
  "octane",
  "dominus",
  "breakout",
  "hybrid",
  "plank",
  "merc",
] as const;

export type Hitbox = (typeof HITBOXES)[number];

export type CatalogItem = {
  id: string;
  slug: string;
  category: Category;
  name: string;
  rarity: Rarity;
  paintable: boolean;
  hitbox?: Hitbox;
  /** Body this decal fits. Omitted when it fits every body. */
  fits?: string;
  description: LocalizedText;
};

export function text(
  en: string,
  pt: string,
  es: string,
  fr: string,
): LocalizedText {
  return { en, pt, es, fr };
}
