import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { hrefWithLang, isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const value = await rootLang();
  const locale = isLocale(value) ? value : "en";
  const dict = getDictionary(locale);

  return (
    <div className="grid gap-3 py-10">
      <h1 className="font-display text-5xl tracking-wide uppercase">
        {dict.notFound.title}
      </h1>
      <p className="text-muted-foreground">{dict.notFound.body}</p>
      <Link href={hrefWithLang("/", locale)} className="text-primary hover:underline">
        {dict.notFound.home}
      </Link>
    </div>
  );
}
