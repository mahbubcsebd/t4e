import { getLocalizedMetadata } from '@/lib/metadata';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/contact/ContactSection";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";



// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function ContactPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "contactPage", path: "/contact-us/" })} />
      <Header />
      <main className="flex-grow">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}


export const fallbackMetadata = {
  title: "Contact Us - Think4Ever",
  description:
    "Contact Think4Ever to discuss code understanding, living blueprints, change-impact analysis and shared context for people and coding agents.",
};

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'contact-us', fallbackMetadata);
}
