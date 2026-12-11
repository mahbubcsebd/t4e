import Header from "@/components/layout/Header";
import { getCustomersCopy } from "@/lib/i18n/customers";
import { getCustomerStoryMetadata } from "@/lib/metadata";
import Footer from "@/components/layout/Footer";
import SecurityStoryContent from "@/components/sections/customers/SecurityStoryContent";

export const metadata = getCustomerStoryMetadata("en", "security-incident-response");

// Also rendered by app/[lang]/customers/security-incident-response/page.js, which passes params.lang.
export default async function SecurityCustomerPage({ params }) {
  const { lang = "en" } = (await params) ?? {};
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <SecurityStoryContent copy={getCustomersCopy(lang)} />
      </main>
      <Footer />
    </div>
  );
}

