import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShowcaseIndexContent from "@/components/sections/showcase/ShowcaseIndexContent";
import { showcaseIndexMetadata } from "@/lib/showcase/metadata";
import { getShowcaseApps, getShowcaseUi, showcaseLang } from "@/lib/showcase/data";

export const metadata = showcaseIndexMetadata;

// Also rendered by app/[lang]/showcase/page.js, which passes params.lang.
export default async function ShowcasePage({ params }) {
  const { lang: routeLang } = (await params) ?? {};
  const lang = showcaseLang(routeLang);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <ShowcaseIndexContent lang={lang} ui={getShowcaseUi(lang)} apps={getShowcaseApps(lang)} />
      </main>
      <Footer />
    </div>
  );
}
