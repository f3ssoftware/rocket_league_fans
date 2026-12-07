import { describe, expect, it } from "vitest";
import { items } from "@/data/items";
import { HITBOXES, LOCALES, type Hitbox } from "@/data/types";
import { isRarity } from "@/data/rarities";
import { dictionaryKeys, getDictionary } from "@/i18n/get-dictionary";
import { filterItems, relatedItems } from "@/lib/filter-items";
import { decideLocale, negotiateLocale } from "@/lib/locales";
import { searchLabels } from "@/lib/search-labels";

const labels = searchLabels(getDictionary("en"), getDictionary("en"));

describe("catalog", () => {
  it("gives every item a unique slug, known rarity, and four descriptions", () => {
    const slugs = new Set<string>();
    expect(items.length).toBeGreaterThanOrEqual(90);

    for (const item of items) {
      expect(slugs.has(item.slug)).toBe(false);
      slugs.add(item.slug);
      expect(item.id).toBe(item.slug);
      expect(isRarity(item.rarity)).toBe(true);
      if (item.category === "bodies") {
        expect(item.hitbox && (HITBOXES as readonly Hitbox[]).includes(item.hitbox)).toBe(
          true,
        );
      }
      for (const locale of LOCALES) {
        expect(item.description[locale].trim().length).toBeGreaterThan(20);
      }
    }
  });

  it("covers every hitbox and the six item categories", () => {
    const hitboxes = new Set(
      items.filter((item) => item.category === "bodies").map((item) => item.hitbox),
    );
    expect([...hitboxes].sort()).toEqual([...HITBOXES].sort());
    expect(new Set(items.map((item) => item.category)).size).toBe(6);
  });

  it("matches a former rarity name such as very rare", () => {
    const found = filterItems(
      items,
      { q: "very rare", sort: "name" },
      labels,
      "en",
    );
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((item) => item.rarity === "deluxe")).toBe(true);
  });

  it("matches Jäger without the umlaut and keeps black market searchable", () => {
    const jaeger = filterItems(items, { q: "jager", sort: "name" }, labels, "en");
    expect(jaeger.some((item) => item.slug === "jaeger-619")).toBe(true);

    const blackMarket = filterItems(
      items,
      { q: "black market", sort: "rarity" },
      labels,
      "pt",
    );
    expect(blackMarket.length).toBeGreaterThan(0);
    expect(blackMarket.every((item) => item.rarity === "black-market")).toBe(true);
    expect(blackMarket[0]?.rarity).toBe("black-market");
  });

  it("filters by hitbox, paint, and sort", () => {
    const planks = filterItems(
      items,
      { q: "", hitbox: "plank", sort: "name" },
      labels,
      "es",
    );
    expect(planks.length).toBeGreaterThan(0);
    expect(planks.every((item) => item.hitbox === "plank")).toBe(true);

    const paintable = filterItems(
      items,
      { q: "heatwave", paintable: "yes", sort: "name" },
      labels,
      "fr",
    );
    expect(paintable).toEqual([]);

    const byName = filterItems(items, { q: "", sort: "name" }, labels, "en").map(
      (item) => item.name,
    );
    expect(byName).toEqual([...byName].sort((a, b) => a.localeCompare(b, "en")));
  });

  it("prefers the same hitbox for related bodies", () => {
    const octane = items.find((item) => item.slug === "octane");
    expect(octane).toBeDefined();
    const related = relatedItems(octane!, items);
    expect(related.every((item) => item.hitbox === "octane")).toBe(true);
    expect(related.some((item) => item.slug === "octane")).toBe(false);
  });
});

describe("locales", () => {
  it("keeps the same dictionary keys in every language", () => {
    const english = dictionaryKeys(getDictionary("en")).sort();
    for (const locale of LOCALES) {
      expect(dictionaryKeys(getDictionary(locale)).sort()).toEqual(english);
    }
  });

  it("negotiates a saved language, then the browser, then English", () => {
    expect(negotiateLocale("fr-FR,fr;q=0.9", "pt")).toBe("pt");
    expect(negotiateLocale("es-MX,es;q=0.8", null)).toBe("es");
    expect(negotiateLocale("de-DE,de;q=0.9", null)).toBe("en");
    expect(negotiateLocale(null, "nope")).toBe("en");
  });

  it("reads lang from the query and rewrites to the internal route", () => {
    expect(decideLocale("/", "", "fr")).toEqual({
      type: "redirect",
      pathname: "/",
      search: "lang=fr",
      locale: "fr",
    });
    expect(decideLocale("/items", "q=heat", "pt")).toEqual({
      type: "redirect",
      pathname: "/items",
      search: "q=heat&lang=pt",
      locale: "pt",
    });
    expect(decideLocale("/items", "lang=es&q=a", "en")).toEqual({
      type: "rewrite",
      pathname: "/es/items",
      search: "q=a",
      locale: "es",
    });
    expect(decideLocale("/items/bodies/octane", "lang=de", "pt")).toEqual({
      type: "redirect",
      pathname: "/items/bodies/octane",
      search: "lang=en",
      locale: "en",
    });
    expect(decideLocale("/pt/items/bodies", "q=1", "en")).toEqual({
      type: "redirect",
      pathname: "/items/bodies",
      search: "q=1&lang=pt",
      locale: "pt",
    });
    expect(decideLocale("/pt-BR/items", "", "en")).toEqual({
      type: "redirect",
      pathname: "/items",
      search: "lang=pt",
      locale: "pt",
    });
  });
});
