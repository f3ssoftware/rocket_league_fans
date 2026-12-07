import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { lang as rootLang } from "next/root-params";
import { LOCALES } from "@/data/types";
import { isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";
import { Shell } from "@/components/shell";
import "../globals.css";

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const value = await rootLang();
  const locale = isLocale(value) ? value : "en";
  const dict = getDictionary(locale);
  return {
    title: {
      default: dict.meta.siteName,
      template: `%s · ${dict.meta.siteName}`,
    },
    description: dict.meta.description,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const value = await rootLang();
  if (!isLocale(value)) redirect("/?lang=en");
  const dict = getDictionary(value);

  return (
    <html lang={value} className="h-full">
      <body className="flex min-h-full flex-col antialiased">
        <Shell lang={value} dict={dict}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
