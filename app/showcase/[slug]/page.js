import { notFound } from "next/navigation";
import ShowcaseAppPage from "@/components/sections/showcase/ShowcaseAppPage";
import { getShowcaseApp, getShowcaseSlugs } from "@/lib/showcase/helpers";
import { buildShowcaseAppMetadata } from "@/lib/showcase/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getShowcaseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return buildShowcaseAppMetadata(slug, "en");
}

export default async function ShowcaseAppRoute({ params }) {
  const { slug } = await params;
  const app = getShowcaseApp(slug, "en");
  if (!app) notFound();
  return <ShowcaseAppPage app={app} lang="en" />;
}
