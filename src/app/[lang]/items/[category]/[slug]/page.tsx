import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { items, getItem } from "@/data/items";
import { PAINTS } from "@/data/paints";
import { hitboxDimensions } from "@/data/hitboxes";
import { isCategory } from "@/data/types";
import { hrefWithLang, isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";
import { relatedItems } from "@/lib/filter-items";
import { formatMessage } from "@/lib/utils";
import { ItemCard } from "@/components/item-card";

export function generateStaticParams() {
  return items.map((item) => ({
    category: item.category,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const item = getItem(slug);
  if (!item || !isLocale(lang)) return {};
  return {
    title: item.name,
    description: item.description[lang],
  };
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ lang: string; category: string; slug: string }>;
}) {
  const { lang, category, slug } = await params;
  if (!isLocale(lang)) redirect("/?lang=en");
  if (!isCategory(category)) notFound();

  const item = getItem(slug);
  if (!item || item.category !== category) notFound();

  const dict = getDictionary(lang);
  const former = dict.raritiesFormer[item.rarity as keyof typeof dict.raritiesFormer];
  const dimensions = item.hitbox ? hitboxDimensions[item.hitbox] : undefined;
  const related = relatedItems(item, items);

  return (
    <article className="grid gap-8">
      <p>
        <Link
          href={hrefWithLang(`/items/${item.category}`, lang)}
          className="text-sm text-primary hover:underline"
        >
          {formatMessage(dict.item.back, {
            category: dict.categories[item.category],
          })}
        </Link>
      </p>
      <header className="grid gap-3">
        <p
          data-rarity={item.rarity}
          className="font-display text-sm tracking-[0.18em] text-(--rarity) uppercase"
        >
          {dict.rarities[item.rarity]}
          {former ? ` · ${formatMessage(dict.item.formerRarity, { name: former })}` : ""}
        </p>
        <h1 className="font-display text-6xl tracking-wide uppercase">{item.name}</h1>
        <p className="max-w-2xl text-lg">{item.description[lang]}</p>
      </header>

      <dl className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">{dict.catalog.category}</dt>
          <dd>{dict.categories[item.category]}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">{dict.catalog.paint}</dt>
          <dd>{item.paintable ? dict.item.paintable : dict.item.notPaintable}</dd>
        </div>
        {item.category === "decals" ? (
          <div>
            <dt className="text-sm text-muted-foreground">{dict.item.fits}</dt>
            <dd>{item.fits ?? dict.item.fitsAll}</dd>
          </div>
        ) : null}
        {item.hitbox && dimensions ? (
          <div className="sm:col-span-2">
            <dt className="text-sm text-muted-foreground">{dict.item.hitbox}</dt>
            <dd className="grid gap-2">
              <span className="font-display text-2xl tracking-wide uppercase">
                {item.hitbox}
              </span>
              <span>{dict.hitboxes[item.hitbox]}</span>
              <span className="text-sm text-muted-foreground">
                {dict.item.length} {dimensions.length.toFixed(2)} {dict.item.units}
                {" · "}
                {dict.item.width} {dimensions.width.toFixed(2)} {dict.item.units}
                {" · "}
                {dict.item.height} {dimensions.height.toFixed(2)} {dict.item.units}
              </span>
            </dd>
          </div>
        ) : null}
      </dl>

      {item.paintable ? (
        <section className="grid gap-3">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            {dict.item.paints}
          </h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {PAINTS.map((paint) => (
              <li
                key={paint.id}
                className="flex items-center gap-2 rounded-md border border-border bg-black/20 px-2 py-2"
              >
                <span
                  className="size-5 shrink-0 rounded-full border border-white/20"
                  style={{ backgroundColor: paint.hex }}
                  aria-hidden
                />
                <span className="text-sm">{dict.paints[paint.id]}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            {dict.item.related}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((entry) => (
              <li key={entry.id}>
                <ItemCard
                  item={entry}
                  lang={lang}
                  categoryLabel={dict.categories[entry.category]}
                  rarityLabel={dict.rarities[entry.rarity]}
                  hitboxLabel={
                    entry.hitbox
                      ? entry.hitbox.charAt(0).toUpperCase() + entry.hitbox.slice(1)
                      : undefined
                  }
                  paintableLabel={dict.item.paintable}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
