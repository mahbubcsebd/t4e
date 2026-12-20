import ComparePage from "@/components/sections/compare/ComparePage";
import { buildCompareMetadata } from "@/lib/compare/metadata";

// Also rendered by app/[lang]/resources/compare-ai-app-builders, which passes params.lang.
// Copy lives in lib/compare/{lang}.js (not in dictionaries).
export default async function CompareAiAppBuildersPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return <ComparePage lang={lang} />;
}

export async function generateMetadata({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return buildCompareMetadata(lang);
}
