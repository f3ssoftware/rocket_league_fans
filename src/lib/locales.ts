import { LOCALES, type Locale } from "@/data/types";

export const LOCALE_COOKIE = "rl_lang";

const LOCALE_LIKE = /^[a-z]{2}(?:-[a-z]{2})?$/i;

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function negotiateLocale(
  acceptLanguage: string | null,
  cookie: string | null,
): Locale {
  if (cookie && isLocale(cookie)) return cookie;
  if (!acceptLanguage) return "en";

  for (const part of acceptLanguage.split(",")) {
    const code = part.split(";")[0]?.trim().toLowerCase() ?? "";
    const base = code.split("-")[0] ?? "";
    if (isLocale(base)) return base;
  }

  return "en";
}

export type LocaleDecision = {
  type: "redirect" | "rewrite";
  pathname: string;
  search: string;
  locale: Locale;
};

function searchParamsFrom(search: string) {
  const value = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(value);
}

/** Drop a leading /en, /pt, /es, /fr (or pt-BR style) prefix, if one is present. */
function withoutLocalePrefix(pathname: string): {
  locale?: Locale;
  invalid: boolean;
  pathname: string;
} {
  const parts = pathname.split("/");
  const first = parts[1] ?? "";
  if (!first || (!isLocale(first) && !LOCALE_LIKE.test(first))) {
    return { invalid: false, pathname };
  }

  const rest = parts.slice(2).join("/");
  const nextPath = rest ? `/${rest}` : "/";
  if (isLocale(first)) return { locale: first, invalid: false, pathname: nextPath };

  const base = first.split("-")[0]?.toLowerCase() ?? "";
  if (isLocale(base)) return { locale: base, invalid: false, pathname: nextPath };
  return { invalid: true, pathname: nextPath };
}

/**
 * The public URL carries `?lang=en|pt|es|fr`. A missing value uses the
 * negotiated locale. A path prefix such as `/pt/items` is redirected to
 * `/items?lang=pt`. A valid query is rewritten to the internal `/pt/...` route.
 */
export function decideLocale(
  pathname: string,
  search: string,
  preferred: Locale,
): LocaleDecision {
  const params = searchParamsFrom(search);
  const prefix = withoutLocalePrefix(pathname);

  if (prefix.locale || prefix.invalid) {
    const locale = prefix.locale ?? "en";
    params.set("lang", locale);
    return {
      type: "redirect",
      pathname: prefix.pathname,
      search: params.toString(),
      locale,
    };
  }

  const raw = params.get("lang");
  if (!raw || !isLocale(raw)) {
    const locale = raw ? "en" : preferred;
    params.set("lang", locale);
    return { type: "redirect", pathname, search: params.toString(), locale };
  }

  params.delete("lang");
  const internal = pathname === "/" ? `/${raw}` : `/${raw}${pathname}`;
  return {
    type: "rewrite",
    pathname: internal,
    search: params.toString(),
    locale: raw,
  };
}

export function hrefWithLang(path: string, lang: Locale, search = "") {
  const params = searchParamsFrom(search);
  params.set("lang", lang);
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

/** Browser path with a locale prefix removed, for links that use `?lang=`. */
export function publicPathname(pathname: string) {
  return withoutLocalePrefix(pathname).pathname;
}
