import { notFound } from "next/navigation";
import ShowcaseAppPage from "@/components/sections/showcase/ShowcaseAppPage";
import { getShowcaseApp, getShowcaseSlugs } from "@/lib/showcase/data";
import { buildShowcaseAppMetadata } from "@/lib/showcase/metadata";
import { NON_DEFAULT_LANGS } from "@/lib/i18n/config";

export const dynamicParams = false;

// English lives at /showcase/<slug>/.
export function generateStaticParams() {
  return NON_DEFAULT_LANGS.flatMap((lang) =>
    getShowcaseSlugs().map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  if (!NON_DEFAULT_LANGS.includes(lang)) return {};
  return buildShowcaseAppMetadata(slug, lang);
}

export default async function TranslatedShowcaseAppRoute({ params }) {
  const { lang, slug } = await params;
  if (!NON_DEFAULT_LANGS.includes(lang)) notFound();
  const app = getShowcaseApp(slug, lang);
  if (!app) notFound();
  return <ShowcaseAppPage app={app} lang={lang} />;
}
