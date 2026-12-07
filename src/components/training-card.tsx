import Link from "next/link";
import type { Locale } from "@/data/types";
import type { TrainingPack } from "@/data/training";
import { hrefWithLang } from "@/lib/locales";

export function TrainingCard({
  pack,
  lang,
  skillLabel,
  difficultyLabel,
}: {
  pack: TrainingPack;
  lang: Locale;
  skillLabel: string;
  difficultyLabel: string;
}) {
  return (
    <Link
      href={hrefWithLang(`/training/${pack.slug}`, lang)}
      className="group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-4 pl-5 transition-colors hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden />
      <span className="flex items-start justify-between gap-3 text-sm text-muted-foreground">
        <span>{skillLabel}</span>
        <span className="font-display tracking-[0.12em] text-accent uppercase">
          {difficultyLabel}
        </span>
      </span>
      <span className="mt-4 grid gap-1">
        <span className="font-display text-2xl leading-none tracking-wide uppercase">
          {pack.name}
        </span>
        <span className="font-mono text-sm tracking-wide text-foreground">
          {pack.code}
        </span>
        {pack.creator ? (
          <span className="text-sm text-muted-foreground">{pack.creator}</span>
        ) : null}
      </span>
    </Link>
  );
}
