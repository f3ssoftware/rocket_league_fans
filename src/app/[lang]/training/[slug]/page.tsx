import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getTraining, trainingPacks } from "@/data/training";
import { hrefWithLang, isLocale } from "@/lib/locales";
import { getDictionary } from "@/i18n/get-dictionary";
import { relatedTraining } from "@/lib/filter-training";
import { CopyCode } from "@/components/copy-code";
import { TrainingCard } from "@/components/training-card";

export function generateStaticParams() {
  return trainingPacks.map((pack) => ({ slug: pack.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const pack = getTraining(slug);
  if (!pack || !isLocale(lang)) return {};
  return {
    title: pack.name,
    description: pack.description[lang],
  };
}

export default async function TrainingDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) redirect("/?lang=en");

  const pack = getTraining(slug);
  if (!pack) notFound();

  const dict = getDictionary(lang);
  const related = relatedTraining(pack, trainingPacks);

  return (
    <article className="grid gap-8">
      <p>
        <Link
          href={hrefWithLang("/training", lang)}
          className="text-sm text-primary hover:underline"
        >
          {dict.training.back}
        </Link>
      </p>
      <header className="grid gap-3">
        <p className="font-display text-sm tracking-[0.18em] text-accent uppercase">
          {dict.training.skills[pack.skill]}
          {" · "}
          {dict.training.difficulties[pack.difficulty]}
        </p>
        <h1 className="font-display text-6xl tracking-wide uppercase">{pack.name}</h1>
        <p className="max-w-2xl text-lg">{pack.description[lang]}</p>
      </header>

      <div className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-sm text-muted-foreground">{dict.training.code}</p>
          <p className="font-mono text-2xl tracking-wide sm:text-3xl">{pack.code}</p>
        </div>
        <CopyCode
          code={pack.code}
          copyLabel={dict.training.copy}
          copiedLabel={dict.training.copied}
        />
      </div>

      <dl className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">{dict.training.skill}</dt>
          <dd>{dict.training.skills[pack.skill]}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">{dict.training.difficulty}</dt>
          <dd>{dict.training.difficulties[pack.difficulty]}</dd>
        </div>
        {pack.creator ? (
          <div>
            <dt className="text-sm text-muted-foreground">{dict.training.creator}</dt>
            <dd>{pack.creator}</dd>
          </div>
        ) : null}
        {pack.shots ? (
          <div>
            <dt className="text-sm text-muted-foreground">{dict.training.shots}</dt>
            <dd>{pack.shots}</dd>
          </div>
        ) : null}
      </dl>

      <section className="grid max-w-2xl gap-2">
        <h2 className="font-display text-3xl tracking-wide uppercase">
          {dict.training.howTitle}
        </h2>
        <p className="text-muted-foreground">{dict.training.howBody}</p>
        <p className="text-sm text-muted-foreground">{dict.training.codeNote}</p>
      </section>

      {related.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="font-display text-3xl tracking-wide uppercase">
            {dict.training.related}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <TrainingCard
                  pack={item}
                  lang={lang}
                  skillLabel={dict.training.skills[item.skill]}
                  difficultyLabel={dict.training.difficulties[item.difficulty]}
                />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
