import { bodies } from "@/data/items/bodies";
import { boosts } from "@/data/items/boosts";
import { decals } from "@/data/items/decals";
import { goalExplosions } from "@/data/items/goal-explosions";
import { trails } from "@/data/items/trails";
import { wheels } from "@/data/items/wheels";
import type { CatalogItem, Category } from "@/data/types";

export const items: CatalogItem[] = [
  ...bodies,
  ...decals,
  ...wheels,
  ...boosts,
  ...trails,
  ...goalExplosions,
];

const bySlug = new Map(items.map((item) => [item.slug, item]));

export function getItem(slug: string) {
  return bySlug.get(slug);
}

export function itemsInCategory(category: Category) {
  return items.filter((item) => item.category === category);
}

export function countByCategory(category: Category) {
  return itemsInCategory(category).length;
}
