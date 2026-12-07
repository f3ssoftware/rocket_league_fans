"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  TRAINING_DIFFICULTIES,
  TRAINING_SKILLS,
  type TrainingPack,
} from "@/data/training";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/get-dictionary";
import {
  filterTraining,
  parseTrainingQuery,
  toTrainingQueryString,
  type TrainingLabels,
  type TrainingQuery,
} from "@/lib/filter-training";
import { hrefWithLang } from "@/lib/locales";
import { formatMessage } from "@/lib/utils";
import { TrainingCard } from "@/components/training-card";
import { FilterSelect } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FilterDialog } from "@/components/ui/dialog";

export function TrainingBrowser({
  lang,
  packs,
  dict,
  labels,
}: {
  lang: Locale;
  packs: TrainingPack[];
  dict: Dictionary;
  labels: TrainingLabels;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = useMemo(
    () => parseTrainingQuery(Object.fromEntries(searchParams.entries())),
    [searchParams],
  );
  const [searchText, setSearchText] = useState(query.q);
  const [syncedQuery, setSyncedQuery] = useState(query.q);
  if (query.q !== syncedQuery) {
    setSyncedQuery(query.q);
    setSearchText(query.q);
  }

  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function writeQuery(next: TrainingQuery) {
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
      searchTimer.current = null;
    }
    const href = hrefWithLang("/training", lang, toTrainingQueryString(next));
    router.replace(href, { scroll: false });
  }

  function onSearchChange(value: string) {
    setSearchText(value);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    const snapshot = query;
    searchTimer.current = setTimeout(() => {
      if (value === snapshot.q) return;
      writeQuery({ ...snapshot, q: value });
    }, 250);
  }

  const filtered = filterTraining(
    packs,
    { ...query, q: searchText },
    labels,
    lang,
  );

  const fieldSets = (prefix: string) => (
    <>
      <FilterSelect
        id={`${prefix}-skill`}
        label={dict.training.skill}
        value={query.skill ?? "all"}
        onValueChange={(value) =>
          writeQuery({
            ...query,
            q: searchText,
            skill: value === "all" ? undefined : (value as TrainingQuery["skill"]),
          })
        }
        options={[
          { value: "all", label: dict.training.anySkill },
          ...TRAINING_SKILLS.map((id) => ({
            value: id,
            label: dict.training.skills[id],
          })),
        ]}
      />
      <FilterSelect
        id={`${prefix}-difficulty`}
        label={dict.training.difficulty}
        value={query.difficulty ?? "all"}
        onValueChange={(value) =>
          writeQuery({
            ...query,
            q: searchText,
            difficulty:
              value === "all" ? undefined : (value as TrainingQuery["difficulty"]),
          })
        }
        options={[
          { value: "all", label: dict.training.anyDifficulty },
          ...TRAINING_DIFFICULTIES.map((id) => ({
            value: id,
            label: dict.training.difficulties[id],
          })),
        ]}
      />
      <FilterSelect
        id={`${prefix}-sort`}
        label={dict.training.sort}
        value={query.sort}
        onValueChange={(value) =>
          writeQuery({
            ...query,
            q: searchText,
            sort: value === "difficulty" ? "difficulty" : "name",
          })
        }
        options={[
          { value: "name", label: dict.training.sortName },
          { value: "difficulty", label: dict.training.sortDifficulty },
        ]}
      />
    </>
  );

  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <p className="font-display text-sm tracking-[0.2em] text-primary uppercase">
          {dict.nav.training}
        </p>
        <h1 className="font-display text-5xl tracking-wide uppercase">
          {dict.training.all}
        </h1>
        <p className="max-w-2xl text-muted-foreground">{dict.training.privateNote}</p>
      </div>

      <div className="grid gap-3">
        <label htmlFor="training-search" className="sr-only">
          {dict.training.searchLabel}
        </label>
        <Input
          id="training-search"
          value={searchText}
          placeholder={dict.training.searchPlaceholder}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <div className="hidden flex-wrap gap-3 md:flex">{fieldSets("desk")}</div>
        <FilterDialog
          trigger={dict.training.filters}
          title={dict.training.filters}
          closeLabel={dict.training.closeFilters}
        >
          <div className="grid gap-3">{fieldSets("sheet")}</div>
        </FilterDialog>
      </div>

      <p className="text-sm text-muted-foreground">
        {formatMessage(
          filtered.length === 1 ? dict.training.result : dict.training.results,
          { count: filtered.length },
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-8">
          <p>{dict.training.empty}</p>
          <Button
            className="mt-4"
            variant="secondary"
            onClick={() => {
              if (searchTimer.current) clearTimeout(searchTimer.current);
              setSearchText("");
              writeQuery({ q: "", sort: "name" });
            }}
          >
            {dict.training.clear}
          </Button>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pack) => (
            <li key={pack.slug}>
              <TrainingCard
                pack={pack}
                lang={lang}
                skillLabel={dict.training.skills[pack.skill]}
                difficultyLabel={dict.training.difficulties[pack.difficulty]}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
