import { describe, expect, it } from "vitest";
import { LOCALES } from "@/data/types";
import {
  TRAINING_SKILLS,
  trainingPacks,
} from "@/data/training";
import { getDictionary } from "@/i18n/get-dictionary";
import { filterTraining, type TrainingLabels } from "@/lib/filter-training";

const english = getDictionary("en");
const labels: TrainingLabels = {
  skill: english.training.skills,
  skillEn: english.training.skills,
  difficulty: english.training.difficulties,
  difficultyEn: english.training.difficulties,
};

describe("private training", () => {
  it("gives every pack a unique slug, a unique code, and four descriptions", () => {
    const slugs = new Set<string>();
    const codes = new Set<string>();
    expect(trainingPacks.length).toBeGreaterThanOrEqual(30);

    for (const pack of trainingPacks) {
      expect(slugs.has(pack.slug)).toBe(false);
      expect(codes.has(pack.code)).toBe(false);
      slugs.add(pack.slug);
      codes.add(pack.code);
      expect(pack.code).toMatch(/^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
      for (const locale of LOCALES) {
        expect(pack.description[locale].trim().length).toBeGreaterThan(20);
      }
    }

    expect(new Set(trainingPacks.map((pack) => pack.skill))).toEqual(
      new Set(TRAINING_SKILLS),
    );
  });

  it("finds a pack from its code with or without dashes", () => {
    const dashed = filterTraining(
      trainingPacks,
      { q: "42BF-686D-E047-574B", sort: "name" },
      labels,
      "en",
    );
    const compact = filterTraining(
      trainingPacks,
      { q: "42bf686de047574b", sort: "name" },
      labels,
      "pt",
    );
    expect(dashed.map((pack) => pack.slug)).toEqual(["shots-you-shouldnt-miss"]);
    expect(compact.map((pack) => pack.slug)).toEqual(["shots-you-shouldnt-miss"]);
  });

  it("matches the English skill name in Portuguese", () => {
    const portuguese = getDictionary("pt");
    const found = filterTraining(
      trainingPacks,
      { q: "saves", sort: "name" },
      {
        skill: portuguese.training.skills,
        skillEn: english.training.skills,
        difficulty: portuguese.training.difficulties,
        difficultyEn: english.training.difficulties,
      },
      "pt",
    );
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((pack) => pack.skill === "saves")).toBe(true);
  });

  it("sorts the hardest packs first", () => {
    const found = filterTraining(
      trainingPacks,
      { q: "", skill: "dribbling", sort: "difficulty" },
      labels,
      "en",
    );
    const ranks = found.map((pack) => pack.difficulty);
    expect(ranks[0]).toBe("advanced");
    expect(ranks.at(-1)).not.toBe("advanced");
  });
});
