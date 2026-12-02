import { notFound } from "next/navigation";
import ShowcaseAppPage from "@/components/sections/showcase/ShowcaseAppPage";
import { getShowcaseApp, getShowcaseSlugs } from "@/lib/showcase/helpers";
import { buildShowcaseAppMetadata } from "@/lib/showcase/metadata";

export const dynamicParams = false;

// Only Spanish has translated app pages; English lives at /showcase/<slug>/.
export function generateStaticParams() {
  return getShowcaseSlugs().map((slug) => ({ lang: "es", slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (lang !== "es") return {};
  return buildShowcaseAppMetadata(slug, "es");
}

export default async function TranslatedShowcaseAppRoute({ params }) {
  const { lang, slug } = await params;
  if (lang !== "es") notFound();
  const app = getShowcaseApp(slug, "es");
  if (!app) notFound();
  return <ShowcaseAppPage app={app} lang="es" />;
}
