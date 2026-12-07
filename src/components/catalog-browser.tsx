"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CATEGORIES,
  HITBOXES,
  RARITIES,
  type CatalogItem,
  type Category,
  type Locale,
} from "@/data/types";
import {
  filterItems,
  parseCatalogQuery,
  toQueryString,
  type CatalogQuery,
  type SearchLabels,
} from "@/lib/filter-items";
import type { Dictionary } from "@/i18n/get-dictionary";
import { hrefWithLang } from "@/lib/locales";
import { formatMessage } from "@/lib/utils";
import { ItemCard } from "@/components/item-card";
import { FilterSelect, type SelectOption } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FilterDialog } from "@/components/ui/dialog";

function hitboxName(id: string) {
  return id.charAt(0).toUpperCase() + id.slice(1);
}

export function CatalogBrowser({
  lang,
  category,
  items,
  dict,
  labels,
}: {
  lang: Locale;
  category?: Category;
  items: CatalogItem[];
  dict: Dictionary;
  labels: SearchLabels;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = useMemo(
    () => parseCatalogQuery(Object.fromEntries(searchParams.entries())),
    [searchParams],
  );
  const [searchText, setSearchText] = useState(query.q);
  const [syncedQuery, setSyncedQuery] = useState(query.q);
  if (query.q !== syncedQuery) {
    setSyncedQuery(query.q);
    setSearchText(query.q);
  }

  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function writeQuery(
    next: CatalogQuery,
    nextCategory: Category | undefined = category,
    history: "push" | "replace" = "replace",
  ) {
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
      searchTimer.current = null;
    }
    const path = nextCategory ? `/items/${nextCategory}` : `/items`;
    const href = hrefWithLang(path, lang, toQueryString(next));
    const navigate = history === "push" ? router.push : router.replace;
    navigate(href, { scroll: false });
  }

  function onSearchChange(value: string) {
    setSearchText(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    const snapshot = query;
    searchTimer.current = setTimeout(() => {
      if (value === snapshot.q) return;
      writeQuery({ ...snapshot, q: value });
    }, 250);
  }

  const filtered = filterItems(items, { ...query, q: searchText }, labels, lang, category);
  const showHitbox = !category || category === "bodies";
  const title = category ? dict.categories[category] : dict.catalog.all;
  const blurb = category ? dict.categoryBlurbs[category] : dict.home.lede;

  const fieldSets = (prefix: string) => {
    const rarityOptions: SelectOption[] = [
      { value: "all", label: dict.catalog.anyRarity },
      ...RARITIES.map((id) => ({ value: id, label: dict.rarities[id] })),
    ];
    return (
      <>
        <FilterSelect
          id={`${prefix}-category`}
          label={dict.catalog.category}
          value={category ?? "all"}
          onValueChange={(value) => {
            const nextCategory = value === "all" ? undefined : (value as Category);
            writeQuery(
              {
                ...query,
                q: searchText,
                hitbox:
                  nextCategory && nextCategory !== "bodies" ? undefined : query.hitbox,
              },
              nextCategory,
              "push",
            );
          }}
          options={[
            { value: "all", label: dict.catalog.anyCategory },
            ...CATEGORIES.map((id) => ({ value: id, label: dict.categories[id] })),
          ]}
        />
        <FilterSelect
          id={`${prefix}-rarity`}
          label={dict.catalog.rarity}
          value={query.rarity ?? "all"}
          onValueChange={(value) =>
            writeQuery({
              ...query,
              q: searchText,
              rarity: value === "all" ? undefined : (value as CatalogQuery["rarity"]),
            })
          }
          options={rarityOptions}
        />
        <FilterSelect
          id={`${prefix}-paint`}
          label={dict.catalog.paint}
          value={query.paintable ?? "all"}
          onValueChange={(value) =>
            writeQuery({
              ...query,
              q: searchText,
              paintable: value === "yes" || value === "no" ? value : undefined,
            })
          }
          options={[
            { value: "all", label: dict.catalog.anyPaint },
            { value: "yes", label: dict.catalog.paintableOnly },
            { value: "no", label: dict.catalog.notPaintable },
          ]}
        />
        {showHitbox ? (
          <FilterSelect
            id={`${prefix}-hitbox`}
            label={dict.catalog.hitbox}
            value={query.hitbox ?? "all"}
            onValueChange={(value) =>
              writeQuery({
                ...query,
                q: searchText,
                hitbox: value === "all" ? undefined : (value as CatalogQuery["hitbox"]),
              })
            }
            options={[
              { value: "all", label: dict.catalog.anyHitbox },
              ...HITBOXES.map((id) => ({ value: id, label: hitboxName(id) })),
            ]}
          />
        ) : null}
        <FilterSelect
          id={`${prefix}-sort`}
          label={dict.catalog.sort}
          value={query.sort}
          onValueChange={(value) =>
            writeQuery({
              ...query,
              q: searchText,
              sort: value === "rarity" ? "rarity" : "name",
            })
          }
          options={[
            { value: "name", label: dict.catalog.sortName },
            { value: "rarity", label: dict.catalog.sortRarity },
          ]}
        />
      </>
    );
  };

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <p className="font-display text-sm tracking-[0.2em] text-primary uppercase">
          {dict.nav.items}
        </p>
        <h1 className="font-display text-5xl tracking-wide uppercase">{title}</h1>
        <p className="max-w-2xl text-muted-foreground">{blurb}</p>
      </div>

      <div className="grid gap-3">
        <label htmlFor="catalog-search" className="sr-only">
          {dict.catalog.searchLabel}
        </label>
        <Input
          id="catalog-search"
          value={searchText}
          placeholder={dict.catalog.searchPlaceholder}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <div className="hidden flex-wrap gap-3 md:flex">{fieldSets("desk")}</div>
        <FilterDialog
          trigger={dict.catalog.filters}
          title={dict.catalog.filters}
          closeLabel={dict.catalog.closeFilters}
        >
          <div className="grid gap-3">{fieldSets("sheet")}</div>
        </FilterDialog>
      </div>

      <p className="text-sm text-muted-foreground">
        {formatMessage(
          filtered.length === 1 ? dict.catalog.result : dict.catalog.results,
          { count: filtered.length },
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8">
          <p>{dict.catalog.empty}</p>
          <Button
            className="mt-4"
            variant="secondary"
            onClick={() => {
              if (searchTimer.current) clearTimeout(searchTimer.current);
              setSearchText("");
              writeQuery({ q: "", sort: "name" });
            }}
          >
            {dict.catalog.clear}
          </Button>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <li key={item.id}>
              <ItemCard
                item={item}
                lang={lang}
                categoryLabel={dict.categories[item.category]}
                rarityLabel={dict.rarities[item.rarity]}
                hitboxLabel={item.hitbox ? hitboxName(item.hitbox) : undefined}
                paintableLabel={dict.item.paintable}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
