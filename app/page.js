import { getLocalizedMetadata } from '@/lib/metadata';

import JsonLd from '@/components/JsonLd';
import { buildHomeLd } from '@/lib/jsonLd';
import { getDictionary } from '@/lib/i18n/dictionaries';
import Footer from '@/components/layout/Footer';
import LangBanner from '@/components/layout/LangBanner';
import Header from '@/components/layout/Header';
import CustomerStrip from '@/components/sections/home/CustomerStrip';
import DiscoverRoleSection from '@/components/sections/home/DiscoverRoleSection';
import PortalStartSection from '@/components/sections/home/PortalStartSection';
import StickyStartBar from '@/components/sections/home/StickyStartBar';
import WhySection from '@/components/sections/home/WhySection';
import HomeHowSection from '@/components/sections/home/HomeHowSection';
import BlueprintSection from '@/components/sections/home/BlueprintSection';
import BuiltWithSection from '@/components/sections/home/BuiltWithSection';
import HomeClosingSection from '@/components/sections/home/HomeClosingSection';

// Also rendered by app/[lang]/page.js, which passes params.lang.
export default async function Home({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildHomeLd({ description: getDictionary(lang).layout?.metaDesc })} />
      <Header />
      <main className="home-clean flex-grow bg-[#FAFBFD]">
        <PortalStartSection />
        <CustomerStrip lang={lang} />
        <WhySection lang={lang} />
        <DiscoverRoleSection />
        <HomeHowSection lang={lang} />
        <BlueprintSection lang={lang} />
        <BuiltWithSection lang={lang} />
        <HomeClosingSection lang={lang} />
      </main>
      <Footer />
      <StickyStartBar />
      <LangBanner lang={lang} />
    </div>
  );
}

export const fallbackMetadata = { alternates: { canonical: '/' } };

export async function generateMetadata() {
  return getLocalizedMetadata('en', 'home', fallbackMetadata);
}
