import type { SearchLabels } from "@/lib/filter-items";
import type { Dictionary } from "@/i18n/get-dictionary";

export function searchLabels(dict: Dictionary, english: Dictionary): SearchLabels {
  return {
    category: dict.categories,
    rarity: dict.rarities,
    rarityFormer: dict.raritiesFormer,
    rarityEn: english.rarities,
    rarityFormerEn: english.raritiesFormer,
  };
}
