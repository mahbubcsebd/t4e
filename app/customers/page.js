import { buildLanguageAlternates } from "@/lib/seo";
import { ENABLED_LANGS } from "@/lib/i18n/config";
import Header from "@/components/layout/Header";
import { getCustomersCopy } from "@/lib/i18n/customers";
import Footer from "@/components/layout/Footer";
import CustomersIndexContent from "@/components/sections/customers/CustomersIndexContent";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";

export const metadata = {
  title: "Customer stories | Think4Ever",
  description:
    "How EY, YogiFi, Insignian Homes and security analyst Jake Williams use Think4Ever to design before they build.",
  alternates: {
    canonical: "/customers/",
    languages: buildLanguageAlternates("/customers/", ENABLED_LANGS),
  },
  openGraph: {
    title: "Customer stories | Think4Ever",
    description:
      "How EY, YogiFi, Insignian Homes and security analyst Jake Williams use Think4Ever to design before they build.",
    url: "https://think4ever.com/customers/",
    type: "website",
    images: [
      {
        url: "https://think4ever.com/images/opengraph-image.jpg",
        width: 1080,
        height: 1081,
        alt: "Think4Ever customer stories",
      },
    ],
  },
};

// Also rendered by app/[lang]/customers/page.js, which passes params.lang.
export default async function CustomersPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildPageLd({ lang, dictKey: "customersPage", path: "/customers/" })} />
      <Header />
      <main className="flex-grow">
        <CustomersIndexContent copy={getCustomersCopy(lang)} />
      </main>
      <Footer />
    </div>
  );
}

