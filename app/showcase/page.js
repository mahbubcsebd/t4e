import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShowcaseIndexContent from "@/components/sections/showcase/ShowcaseIndexContent";
import { showcaseIndexMetadata } from "@/lib/showcase/metadata";

export const metadata = showcaseIndexMetadata;

export default function ShowcasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <ShowcaseIndexContent />
      </main>
      <Footer />
    </div>
  );
}
