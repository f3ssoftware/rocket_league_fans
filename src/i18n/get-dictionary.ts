import en from "@/i18n/en.json";
import es from "@/i18n/es.json";
import fr from "@/i18n/fr.json";
import pt from "@/i18n/pt.json";
import type { Locale } from "@/data/types";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  pt: pt as Dictionary,
  es: es as Dictionary,
  fr: fr as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function dictionaryKeys(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return [prefix];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    dictionaryKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}
