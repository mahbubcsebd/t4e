import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShowcaseAppDetail from "./ShowcaseAppDetail";

export default function ShowcaseAppPage({ app, lang }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow">
        <ShowcaseAppDetail app={app} lang={lang} />
      </main>
      <Footer />
    </div>
  );
}
