import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AppsHero from "@/components/sections/apps/AppsHero";
import AppsBenefits from "@/components/sections/apps/AppsBenefits";
import AppsPlatforms from "@/components/sections/apps/AppsPlatforms";
import AppsScreenshots from "@/components/sections/apps/AppsScreenshots";
import AppsSteps from "@/components/sections/apps/AppsSteps";
import AppsFaq from "@/components/sections/apps/AppsFaq";
import AppsCta from "@/components/sections/apps/AppsCta";
import { getLocalizedMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";

// Also rendered by the matching app/[lang] page, which passes params.lang.
export default async function AppsPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <JsonLd data={buildPageLd({ lang, dictKey: "appsPage", path: "/apps/" })} />
      <Header />
      <main className="flex-grow">
        <AppsHero />
        <AppsBenefits />
        <AppsPlatforms />
        <AppsScreenshots />
        <AppsSteps />
        <AppsFaq />
        <AppsCta />
      </main>
      <Footer />
    </div>
  );
}

export const fallbackMetadata = {
  title: "Think4Ever Apps for Windows, Android and iOS",
  description:
    "Download Think4Ever for Windows, Android and iOS. Native apps connect you to your Think4Ever workspace, with the same capabilities as the web platform.",
};

export async function generateMetadata() {
  return getLocalizedMetadata("en", "apps", fallbackMetadata);
}
