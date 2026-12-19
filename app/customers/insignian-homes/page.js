import Header from "@/components/layout/Header";
import { getCustomersCopy } from "@/lib/i18n/customers";
import { getCustomerStoryMetadata } from "@/lib/metadata";
import Footer from "@/components/layout/Footer";
import InsignianStoryContent from "@/components/sections/customers/InsignianStoryContent";
import JsonLd from "@/components/JsonLd";
import { buildCustomerStoryLd } from "@/lib/pageLd";

export const metadata = getCustomerStoryMetadata("en", "insignian-homes");

// Also rendered by app/[lang]/customers/insignian-homes/page.js, which passes params.lang.
export default async function InsignianCustomerPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildCustomerStoryLd({ lang, slug: "insignian-homes" })} />
      <Header />
      <main className="flex-grow">
        <InsignianStoryContent copy={getCustomersCopy(lang)} />
      </main>
      <Footer />
    </div>
  );
}

