import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, negotiateLocale, resolveLocalePath } from "@/lib/locales";

export function proxy(request: NextRequest) {
  const preferred = negotiateLocale(
    request.headers.get("accept-language"),
    request.cookies.get(LOCALE_COOKIE)?.value ?? null,
  );
  const result = resolveLocalePath(request.nextUrl.pathname, preferred);
  if (result.action === "next") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = result.pathname;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
