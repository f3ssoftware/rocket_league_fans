import {
  difficultyRank,
  isTrainingDifficulty,
  isTrainingSkill,
  type TrainingDifficulty,
  type TrainingPack,
  type TrainingSkill,
} from "@/data/training";
import type { Locale } from "@/data/types";
import { fold } from "@/lib/normalize";

export type TrainingSort = "name" | "difficulty";

export type TrainingQuery = {
  q: string;
  skill?: TrainingSkill;
  difficulty?: TrainingDifficulty;
  sort: TrainingSort;
};

export type TrainingLabels = {
  skill: Record<TrainingSkill, string>;
  skillEn: Record<TrainingSkill, string>;
  difficulty: Record<TrainingDifficulty, string>;
  difficultyEn: Record<TrainingDifficulty, string>;
};

type RawSearch = Record<string, string | string[] | undefined>;

function first(raw: RawSearch, key: string) {
  const value = raw[key];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function parseTrainingQuery(raw: RawSearch): TrainingQuery {
  const skill = first(raw, "skill");
  const difficulty = first(raw, "difficulty");
  const sort = first(raw, "sort");
  return {
    q: first(raw, "q").trim(),
    skill: isTrainingSkill(skill) ? skill : undefined,
    difficulty: isTrainingDifficulty(difficulty) ? difficulty : undefined,
    sort: sort === "difficulty" ? "difficulty" : "name",
  };
}

export function toTrainingQueryString(query: TrainingQuery) {
  const params = new URLSearchParams();
  if (query.q) params.set("q", query.q);
  if (query.skill) params.set("skill", query.skill);
  if (query.difficulty) params.set("difficulty", query.difficulty);
  if (query.sort === "difficulty") params.set("sort", "difficulty");
  return params.toString();
}

function compact(value: string) {
  return fold(value).replace(/[^a-z0-9]/g, "");
}

export function filterTraining(
  packs: TrainingPack[],
  query: TrainingQuery,
  labels: TrainingLabels,
  locale: Locale,
) {
  const needle = fold(query.q);
  const codeNeedle = compact(query.q);
  const codeSearch = /^[0-9a-f\-\s]+$/i.test(query.q) && codeNeedle.length >= 4;

  const matched = packs.filter((pack) => {
    if (query.skill && pack.skill !== query.skill) return false;
    if (query.difficulty && pack.difficulty !== query.difficulty) return false;
    if (!needle) return true;
    const haystack = [
      pack.name,
      pack.creator ?? "",
      pack.code,
      pack.description[locale],
      labels.skill[pack.skill],
      labels.skillEn[pack.skill],
      labels.difficulty[pack.difficulty],
      labels.difficultyEn[pack.difficulty],
    ];
    if (haystack.some((value) => fold(value).includes(needle))) return true;
    return codeSearch && compact(pack.code).includes(codeNeedle);
  });

  return matched.sort((a, b) => {
    if (query.sort === "difficulty") {
      const byRank = difficultyRank[b.difficulty] - difficultyRank[a.difficulty];
      if (byRank !== 0) return byRank;
    }
    return a.name.localeCompare(b.name);
  });
}

export function relatedTraining(pack: TrainingPack, packs: TrainingPack[]) {
  return packs
    .filter((other) => other.slug !== pack.slug && other.skill === pack.skill)
    .sort((a, b) => {
      const aSame = a.difficulty === pack.difficulty ? 0 : 1;
      const bSame = b.difficulty === pack.difficulty ? 0 : 1;
      if (aSame !== bSame) return aSame - bSame;
      return a.name.localeCompare(b.name);
    })
    .slice(0, 4);
}
