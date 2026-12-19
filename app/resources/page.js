import { getLocalizedMetadata } from '@/lib/metadata';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResourceGrid from "@/components/sections/resources/ResourceGrid";
import CtaSection from "@/components/sections/home/CtaSection";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";



// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function ResourcesPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "resourcesPage", path: "/resources/" })} />
      <Header />
      <main className="flex-grow">
        <ResourceGrid />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}


export const fallbackMetadata = {
  title: "Think4Ever Resources — Product Videos, White Papers and Guides",
  description: "Product demonstrations, white papers and practical guidance for understanding software, designing systems and building with shared context.",
};

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'resources', fallbackMetadata);
}
