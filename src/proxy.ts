import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "@/data/types";
import { LOCALE_COOKIE, decideLocale, negotiateLocale } from "@/lib/locales";

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export function proxy(request: NextRequest) {
  const preferred = negotiateLocale(
    request.headers.get("accept-language"),
    request.cookies.get(LOCALE_COOKIE)?.value ?? null,
  );
  const decision = decideLocale(
    request.nextUrl.pathname,
    request.nextUrl.search,
    preferred,
  );
  const url = request.nextUrl.clone();
  url.pathname = decision.pathname;
  url.search = decision.search ? `?${decision.search}` : "";

  if (decision.type === "redirect") {
    return withLocaleCookie(NextResponse.redirect(url), decision.locale);
  }

  return withLocaleCookie(NextResponse.rewrite(url), decision.locale);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
