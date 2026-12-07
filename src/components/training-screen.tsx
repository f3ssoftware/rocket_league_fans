import { Suspense } from "react";
import { redirect } from "next/navigation";
import { trainingPacks } from "@/data/training";
import { isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";
import type { TrainingLabels } from "@/lib/filter-training";
import { TrainingBrowser } from "@/components/training-browser";

export function TrainingScreen({ lang }: { lang: string }) {
  if (!isLocale(lang)) redirect("/training?lang=en");
  const dict = getDictionary(lang);
  const english = getDictionary("en");
  const labels: TrainingLabels = {
    skill: dict.training.skills,
    skillEn: english.training.skills,
    difficulty: dict.training.difficulties,
    difficultyEn: english.training.difficulties,
  };

  return (
    <Suspense
      fallback={
        <p className="text-muted-foreground" role="status">
          {dict.training.loading}
        </p>
      }
    >
      <TrainingBrowser lang={lang} packs={trainingPacks} dict={dict} labels={labels} />
    </Suspense>
  );
}
