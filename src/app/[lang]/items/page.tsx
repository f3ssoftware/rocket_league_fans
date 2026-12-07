import { CatalogScreen } from "@/components/catalog-screen";

export default async function ItemsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return <CatalogScreen lang={lang} />;
}
