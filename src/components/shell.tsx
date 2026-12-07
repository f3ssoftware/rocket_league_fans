import { Suspense } from "react";
import Link from "next/link";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/get-dictionary";
import { hrefWithLang } from "@/lib/locales";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Separator } from "@/components/ui/separator";

export function Shell({
  lang,
  dict,
  children,
}: {
  lang: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {dict.nav.skip}
      </a>
      <header className="border-b border-border bg-black/40">
        <div className="h-1 bg-linear-to-r from-primary via-white/70 to-accent" />
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4">
          <Link href={hrefWithLang("/", lang)} className="grid leading-none">
            <span className="font-display text-3xl tracking-[0.08em] uppercase">
              {dict.meta.siteName}
            </span>
            <span className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
              {dict.meta.tagline}
            </span>
          </Link>
          <nav aria-label={dict.nav.main} className="flex items-center gap-2">
            <Link
              href={hrefWithLang("/", lang)}
              className="rounded-md px-3 py-2 text-sm hover:bg-white/5"
            >
              {dict.nav.home}
            </Link>
            <Link
              href={hrefWithLang("/items", lang)}
              className="rounded-md px-3 py-2 text-sm hover:bg-white/5"
            >
              {dict.nav.items}
            </Link>
            <Link
              href={hrefWithLang("/training", lang)}
              className="rounded-md px-3 py-2 text-sm hover:bg-white/5"
            >
              {dict.nav.training}
            </Link>
            <Suspense
              fallback={
                <span className="inline-flex h-10 items-center rounded-md border border-border px-3 text-sm">
                  {dict.languages[lang]}
                </span>
              }
            >
              <LanguageSwitcher
                lang={lang}
                label={dict.nav.language}
                languages={dict.languages}
              />
            </Suspense>
          </nav>
        </div>
      </header>
      <main id="content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {children}
      </main>
      <footer className="mt-auto border-t border-border">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-6">
          <Separator />
          <p className="max-w-3xl text-sm text-muted-foreground">{dict.footer.disclaimer}</p>
        </div>
      </footer>
    </>
  );
}
