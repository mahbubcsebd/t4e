import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CtaSection from "@/components/sections/home/CtaSection";
import JsonLd from "@/components/JsonLd";
import { buildCompareLd, getCompareCopy } from "@/lib/compare";
import CompareHero from "./CompareHero";
import { Summary, Differences, FitNotes } from "./CompareCards";
import { CapabilityTable, PricingTable } from "./CompareTables";
import CompareFaq from "./CompareFaq";
import CompareSources from "./CompareSources";

export default function ComparePage({ lang = "en" }) {
  const copy = getCompareCopy(lang);
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildCompareLd(copy, lang)} />
      <Header />
      <main className="flex-grow">
        <CompareHero ui={copy.ui} />
        <Summary ui={copy.ui} points={copy.summaryPoints} />
        <CapabilityTable ui={copy.ui} products={copy.productNames} rows={copy.capabilityRows} />
        <Differences ui={copy.ui} items={copy.differences} />
        <FitNotes ui={copy.ui} items={copy.fitNotes} />
        <PricingTable ui={copy.ui} rows={copy.pricingRows} />
        <CompareFaq title={copy.ui.faqTitle} items={copy.faq} />
        <CompareSources ui={copy.ui} sources={copy.sources} />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
