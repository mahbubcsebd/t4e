import Header from "@/components/layout/Header";
import { getCustomersCopy } from "@/lib/i18n/customers";
import { getCustomerStoryMetadata } from "@/lib/metadata";
import Footer from "@/components/layout/Footer";
import EyStoryContent from "@/components/sections/customers/EyStoryContent";
import JsonLd from "@/components/JsonLd";
import { buildCustomerStoryLd } from "@/lib/pageLd";

export const metadata = getCustomerStoryMetadata("en", "ey");

// Also rendered by app/[lang]/customers/ey/page.js, which passes params.lang.
export default async function EyCustomerPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildCustomerStoryLd({ lang, slug: "ey" })} />
      <Header />
      <main className="flex-grow">
        <EyStoryContent copy={getCustomersCopy(lang)} />
      </main>
      <Footer />
    </div>
  );
}

