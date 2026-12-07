import Link from "next/link";
import type { CatalogItem, Category, Locale, Rarity } from "@/data/types";
import { hrefWithLang } from "@/lib/locales";
import { CategoryIcon } from "@/components/category-icon";

export function ItemCard({
  item,
  lang,
  categoryLabel,
  rarityLabel,
  hitboxLabel,
  paintableLabel,
}: {
  item: CatalogItem;
  lang: Locale;
  categoryLabel: string;
  rarityLabel: string;
  hitboxLabel?: string;
  paintableLabel: string;
}) {
  return (
    <Link
      href={hrefWithLang(`/items/${item.category}/${item.slug}`, lang)}
      className="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-4 pl-5 transition-colors hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span
        data-rarity={item.rarity}
        className="absolute inset-y-0 left-0 w-1 bg-(--rarity)"
        aria-hidden
      />
      <span className="flex items-start justify-between gap-3 text-muted-foreground">
        <CategoryIcon category={item.category} />
        <span
          data-rarity={item.rarity}
          className="font-display text-sm tracking-[0.12em] text-(--rarity) uppercase"
        >
          {rarityLabel}
        </span>
      </span>
      <span className="mt-4 grid gap-1">
        <span className="font-display text-2xl leading-none tracking-wide uppercase">
          {item.name}
        </span>
        <span className="text-sm text-muted-foreground">
          {categoryLabel}
          {hitboxLabel ? ` · ${hitboxLabel}` : ""}
          {item.paintable ? ` · ${paintableLabel}` : ""}
        </span>
      </span>
    </Link>
  );
}

export type ItemCardLabels = {
  categories: Record<Category, string>;
  rarities: Record<Rarity, string>;
  hitboxes: Record<string, string>;
  paintable: string;
};
