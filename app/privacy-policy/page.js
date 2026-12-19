import { getLocalizedMetadata } from '@/lib/metadata';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PrivacyContent from "@/components/sections/legal/PrivacyContent";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";



// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function PrivacyPolicyPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang, dictKey: "privacyPolicyPage", path: "/privacy-policy/" })} />
      <Header />
      <main className="flex-grow">
        <PrivacyContent />
      </main>
      <Footer />
    </div>
  );
}


export const fallbackMetadata = {
  title: "Privacy Policy - Think4Ever",
  description: "Learn how Think4Ever collects, uses, discloses, and protects your personal information.",
};

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'privacy-policy', fallbackMetadata);
}
