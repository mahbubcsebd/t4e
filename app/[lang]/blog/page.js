import JsonLd from "@/components/JsonLd";
import { buildPageLd } from "@/lib/pageLd";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogGridSection from "@/components/sections/blog/BlogGridSection";
import { getAllPosts } from "@/lib/markdown";
import { notFound } from "next/navigation";
import { getBlogIndexMetadata } from "@/lib/metadata";
import { NON_DEFAULT_LANGS } from "@/lib/i18n/config";

export const dynamicParams = false;

// English lives at /blog/.
export async function generateStaticParams() {
  return NON_DEFAULT_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(props) {
  const { lang } = await props.params;
  return getBlogIndexMetadata(lang);
}

export default async function TranslatedBlogPage(props) {
  const { lang } = await props.params;
  if (!NON_DEFAULT_LANGS.includes(lang)) notFound();

  const posts = getAllPosts(lang);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd data={buildPageLd({ lang: lang, dictKey: "blogPage", path: "/blog/" })} />
      <Header />
      <main className="flex-grow">
        <BlogGridSection posts={posts} currentLang={lang} />
      </main>
      <Footer />
    </div>
  );
}
