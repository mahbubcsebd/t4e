import Header from "@/components/layout/Header";
import { getCustomersCopy } from "@/lib/i18n/customers";
import { getCustomerStoryMetadata } from "@/lib/metadata";
import Footer from "@/components/layout/Footer";
import YogiFiStoryContent from "@/components/sections/customers/YogiFiStoryContent";
import JsonLd from "@/components/JsonLd";
import { buildCustomerStoryLd } from "@/lib/pageLd";

export const metadata = getCustomerStoryMetadata("en", "yogifi");

// Also rendered by app/[lang]/customers/yogifi/page.js, which passes params.lang.
export default async function YogiFiCustomerPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildCustomerStoryLd({ lang, slug: "yogifi" })} />
      <Header />
      <main className="flex-grow">
        <YogiFiStoryContent copy={getCustomersCopy(lang)} />
      </main>
      <Footer />
    </div>
  );
}

