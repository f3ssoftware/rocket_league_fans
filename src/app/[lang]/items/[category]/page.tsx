import { CATEGORIES } from "@/data/types";
import { CatalogScreen } from "@/components/catalog-screen";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category } = await params;
  return <CatalogScreen lang={lang} category={category} />;
}
