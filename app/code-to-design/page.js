import { getLocalizedMetadata } from '@/lib/metadata';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CodeToDesignHero from "@/components/sections/code-to-design/CodeToDesignHero";
import SeeSystem from "@/components/sections/code-to-design/SeeSystem";
import WhereItHelps from "@/components/sections/code-to-design/WhereItHelps";
import CtaSection from "@/components/sections/home/CtaSection";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";



// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function CodeToDesignPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "codeToDesignPage", path: "/code-to-design/" })} />
      <Header />
      <main className="flex-grow">
        <CodeToDesignHero />
        <SeeSystem />
        <WhereItHelps />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}


export const fallbackMetadata = {
  title: "Code to Design — Understand and Visualize Your Software | Think4Ever",
  description: "Turn an existing software project into a living, reviewable blueprint of architecture, dependencies, workflows and business rules.",
};

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'code-to-design', fallbackMetadata);
}
