"use client";

import { usePathname, useRouter } from "next/navigation";
import { LOCALES, type Locale } from "@/data/types";
import { publicPathname, rememberLocale } from "@/lib/locales";
import { Menu, MenuItem } from "@/components/ui/dropdown-menu";

export function LanguageSwitcher({
  lang,
  label,
  languages,
}: {
  lang: Locale;
  label: string;
  languages: Record<Locale, string>;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    rememberLocale(next);
    const params = new URLSearchParams(window.location.search);
    params.set("lang", next);
    router.push(`${publicPathname(pathname)}?${params.toString()}`);
  }

  return (
    <Menu label={label} trigger={<span lang={lang}>{languages[lang]}</span>}>
      {LOCALES.map((locale) => (
        <MenuItem
          key={locale}
          active={locale === lang}
          onSelect={() => switchTo(locale)}
        >
          <span lang={locale}>{languages[locale]}</span>
        </MenuItem>
      ))}
    </Menu>
  );
}
