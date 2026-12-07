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

export function resolveLocalePath(
  pathname: string,
  preferred: Locale,
): { action: "next" } | { action: "redirect"; pathname: string } {
  const segments = pathname.split("/");
  const first = segments[1] ?? "";

  if (isLocale(first)) return { action: "next" };

  if (LOCALE_LIKE.test(first)) {
    const base = first.split("-")[0]?.toLowerCase() ?? "";
    segments[1] = isLocale(base) ? base : "en";
    const next = segments.join("/");
    return { action: "redirect", pathname: next || "/en" };
  }

  const suffix = pathname === "/" ? "" : pathname;
  return { action: "redirect", pathname: `/${preferred}${suffix}` };
}
