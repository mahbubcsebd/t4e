import { getLocalizedMetadata } from '@/lib/metadata';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SecurityHero from "@/components/sections/security/SecurityHero";
import OperatingPrinciples from "@/components/sections/security/OperatingPrinciples";
import EnterpriseEvaluation from "@/components/sections/security/EnterpriseEvaluation";
import DataHandling from "@/components/sections/security/DataHandling";
import CtaSection from "@/components/sections/home/CtaSection";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";



// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function SecurityPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "securityPage", path: "/security/", faqPath: "securityPage.dataItems" })} />
      <Header />
      <main className="flex-grow">
        <SecurityHero />
        <OperatingPrinciples />
        <DataHandling lang={lang} />
        <EnterpriseEvaluation />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}


export const fallbackMetadata = {
  title: "Think4Ever Trust & Security — Controlled Context for Agentic Development",
  description: "Review repository access, keep humans in the decision loop, choose your coding tools and discuss private deployment for enterprise environments.",
};

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'security', fallbackMetadata);
}
