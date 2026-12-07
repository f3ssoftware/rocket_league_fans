import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { items } from "@/data/items";
import { isCategory, type Category } from "@/data/types";
import { isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";
import { searchLabels } from "@/lib/search-labels";
import { CatalogBrowser } from "@/components/catalog-browser";

export function CatalogScreen({
  lang,
  category,
}: {
  lang: string;
  category?: string;
}) {
  if (!isLocale(lang)) redirect("/items?lang=en");
  if (category && !isCategory(category)) notFound();

  const dict = getDictionary(lang);
  const english = getDictionary("en");

  return (
    <Suspense
      fallback={
        <p className="text-muted-foreground" role="status">
          {dict.catalog.loading}
        </p>
      }
    >
      <CatalogBrowser
        lang={lang}
        category={category as Category | undefined}
        items={items}
        dict={dict}
        labels={searchLabels(dict, english)}
      />
    </Suspense>
  );
}
