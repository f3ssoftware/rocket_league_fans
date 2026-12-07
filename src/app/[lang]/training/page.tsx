import { TrainingScreen } from "@/components/training-screen";

export default async function TrainingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <TrainingScreen lang={lang} />;
}
