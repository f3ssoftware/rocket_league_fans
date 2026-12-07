import Form from "next/form";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CATEGORIES } from "@/data/types";
import { hrefWithLang, isLocale } from "@/lib/locales";
import { countByCategory } from "@/data/items";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatMessage } from "@/lib/utils";
import { CategoryIcon } from "@/components/category-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) redirect("/?lang=en");
  const dict = getDictionary(lang);

  return (
    <div className="grid gap-10">
      <section className="grid gap-4">
        <p className="font-display text-sm tracking-[0.22em] text-primary uppercase">
          {dict.home.kicker}
        </p>
        <h1 className="max-w-3xl font-display text-6xl leading-[0.9] tracking-wide uppercase sm:text-7xl">
          {dict.home.title}
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">{dict.home.lede}</p>
        <Form action="/items" className="mt-2 grid max-w-xl gap-2">
          <input type="hidden" name="lang" value={lang} />
          <label htmlFor="home-search" className="text-sm">
            {dict.home.searchLabel}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="home-search"
              name="q"
              placeholder={dict.home.searchPlaceholder}
            />
            <Button type="submit">{dict.home.search}</Button>
          </div>
        </Form>
      </section>

      <section className="grid gap-4">
        <h2 className="font-display text-3xl tracking-wide uppercase">
          {dict.home.categories}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                href={hrefWithLang(`/items/${category}`, lang)}
                className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="text-foreground">
                  <CategoryIcon category={category} />
                </span>
                <span className="font-display text-3xl tracking-wide uppercase">
                  {dict.categories[category]}
                </span>
                <span className="text-sm text-muted-foreground">
                  {dict.categoryBlurbs[category]}
                </span>
                <span className="mt-auto text-sm text-primary">
                  {formatMessage(dict.catalog.results, {
                    count: countByCategory(category),
                  })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-4 rounded-xl border border-border bg-card p-5">
        <p className="font-display text-sm tracking-[0.22em] text-accent uppercase">
          {dict.nav.training}
        </p>
        <h2 className="font-display text-4xl tracking-wide uppercase">
          {dict.home.trainingTitle}
        </h2>
        <p className="max-w-2xl text-muted-foreground">{dict.home.trainingLede}</p>
        <Form action="/training" className="grid max-w-xl gap-2">
          <input type="hidden" name="lang" value={lang} />
          <label htmlFor="training-home-search" className="text-sm">
            {dict.home.trainingSearchLabel}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="training-home-search"
              name="q"
              placeholder={dict.home.trainingSearchPlaceholder}
            />
            <Button type="submit" variant="secondary">
              {dict.home.search}
            </Button>
          </div>
        </Form>
        <Link
          href={hrefWithLang("/training", lang)}
          className="text-sm text-primary hover:underline"
        >
          {dict.home.trainingOpen}
        </Link>
      </section>
    </div>
  );
}
