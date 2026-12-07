import { RARITIES, type Rarity } from "@/data/types";

export type RarityMeta = {
  id: Rarity;
  /** Higher sorts first when the shelf is ordered by rarity. */
  rank: number;
  /** April 2024 name, when the old name is different. */
  formerId?: "common" | "uncommon" | "rare" | "very-rare" | "limited";
};

export const rarityMeta: Record<Rarity, RarityMeta> = {
  base: { id: "base", rank: 1, formerId: "common" },
  sport: { id: "sport", rank: 2, formerId: "uncommon" },
  special: { id: "special", rank: 3, formerId: "rare" },
  deluxe: { id: "deluxe", rank: 4, formerId: "very-rare" },
  import: { id: "import", rank: 5 },
  luxury: { id: "luxury", rank: 6, formerId: "limited" },
  exotic: { id: "exotic", rank: 7 },
  "black-market": { id: "black-market", rank: 8 },
  premium: { id: "premium", rank: 5 },
  legacy: { id: "legacy", rank: 5 },
};

export function isRarity(value: string): value is Rarity {
  return (RARITIES as readonly string[]).includes(value);
}
