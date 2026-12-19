import { getLocalizedMetadata } from "@/lib/metadata";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TermsContent from "@/components/sections/legal/TermsContent";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";

// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function TermsAndConditionsPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "termsPage", path: "/terms-and-conditions/" })} />
      <Header />
      <main className="flex-grow">
        <TermsContent />
      </main>
      <Footer />
    </div>
  );
}

export const fallbackMetadata = {
  title: "Terms and Conditions - Think4Ever",
  description:
    "Terms and Conditions governing the use of Think4Ever platforms and services.",
};

export async function generateMetadata() {
  return getLocalizedMetadata("en", "terms-and-conditions", fallbackMetadata);
}
