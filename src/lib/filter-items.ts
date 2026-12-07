import { rarityMeta } from "@/data/rarities";
import type {
  CatalogItem,
  Category,
  Hitbox,
  Locale,
  Rarity,
} from "@/data/types";
import { isHitbox } from "@/data/hitboxes";
import { isRarity } from "@/data/rarities";
import { fold } from "@/lib/normalize";

export type PaintableFilter = "yes" | "no";
export type SortKey = "name" | "rarity";

export type CatalogQuery = {
  q: string;
  rarity?: Rarity;
  paintable?: PaintableFilter;
  hitbox?: Hitbox;
  sort: SortKey;
};

export type SearchLabels = {
  category: Record<Category, string>;
  rarity: Record<Rarity, string>;
  rarityFormer: Partial<Record<Rarity, string>>;
  /** English names stay searchable on every locale. */
  rarityEn: Record<Rarity, string>;
  rarityFormerEn: Partial<Record<Rarity, string>>;
};

type RawSearch = Record<string, string | string[] | undefined>;

function first(raw: RawSearch, key: string) {
  const value = raw[key];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function parseCatalogQuery(raw: RawSearch): CatalogQuery {
  const paintable = first(raw, "paintable");
  const rarity = first(raw, "rarity");
  const hitbox = first(raw, "hitbox");
  const sort = first(raw, "sort");

  return {
    q: first(raw, "q").trim(),
    rarity: isRarity(rarity) ? rarity : undefined,
    paintable: paintable === "yes" || paintable === "no" ? paintable : undefined,
    hitbox: isHitbox(hitbox) ? hitbox : undefined,
    sort: sort === "rarity" ? "rarity" : "name",
  };
}

export function toQueryString(query: CatalogQuery) {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.rarity) params.set("rarity", query.rarity);
  if (query.paintable) params.set("paintable", query.paintable);
  if (query.hitbox) params.set("hitbox", query.hitbox);
  if (query.sort === "rarity") params.set("sort", "rarity");
  return params.toString();
}

export function filterItems(
  items: CatalogItem[],
  query: CatalogQuery,
  labels: SearchLabels,
  locale: Locale,
  category?: Category,
) {
  const needle = fold(query.q);

  const matched = items.filter((item) => {
    if (category && item.category !== category) return false;
    if (query.rarity && item.rarity !== query.rarity) return false;
    if (query.paintable === "yes" && !item.paintable) return false;
    if (query.paintable === "no" && item.paintable) return false;
    if (query.hitbox && item.hitbox !== query.hitbox) return false;
    if (!needle) return true;

    const former = labels.rarityFormer[item.rarity] ?? "";
    const formerEn = labels.rarityFormerEn[item.rarity] ?? "";
    const haystack = fold(
      [
        item.name,
        item.description[locale],
        labels.category[item.category],
        labels.rarity[item.rarity],
        former,
        labels.rarityEn[item.rarity],
        formerEn,
      ].join(" "),
    );
    return haystack.includes(needle);
  });

  return matched.sort((a, b) => {
    if (query.sort === "rarity") {
      const byRank = rarityMeta[b.rarity].rank - rarityMeta[a.rarity].rank;
      if (byRank !== 0) return byRank;
    }
    return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
  });
}

export function relatedItems(item: CatalogItem, items: CatalogItem[], limit = 4) {
  const others = items.filter(
    (candidate) =>
      candidate.category === item.category && candidate.id !== item.id,
  );
  if (!item.hitbox) return others.slice(0, limit);

  const sameHitbox = others.filter((candidate) => candidate.hitbox === item.hitbox);
  const rest = others.filter((candidate) => candidate.hitbox !== item.hitbox);
  return [...sameHitbox, ...rest].slice(0, limit);
}
