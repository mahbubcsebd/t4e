import { getPostBySlug, getAllPosts } from "@/lib/markdown";
import { SITE_URL } from "@/lib/authors";
import { notFound } from "next/navigation";
import { BlogDetailNav } from "@/components/sections/blog/BlogDetailNav";
import { BlogArticle } from "@/components/sections/blog/BlogArticle";
import BlogMarkdown from "@/components/sections/blog/BlogMarkdown";
import { BlogRecommendations } from "@/components/sections/blog/BlogRecommendations";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import JsonLd from "@/components/JsonLd";
import { contentAlternates, hasTranslation, seoText } from "@/lib/contentSeo";
import { NON_DEFAULT_LANGS, localePath } from "@/lib/i18n/config";
import { buildArticleLd, toIsoDate } from "@/lib/jsonLd";
import { buildContentBreadcrumbDoc } from "@/lib/breadcrumbLd";

export const dynamicParams = false;

export async function generateMetadata(props) {
  const params = await props.params;
  const { lang, slug } = params;

  if (!NON_DEFAULT_LANGS.includes(lang)) return {};

  const post = getPostBySlug(slug, lang);
  if (!post) return {};

  const { title, description } = seoText(post, "Think4Ever Blog");
  const relativeImageUrl = post.image || `/images/opengraph-image.jpg`;
  const imageUrl = relativeImageUrl.startsWith('http') 
    ? relativeImageUrl 
    : `https://think4ever.com${relativeImageUrl}`;

  return {
    title,
    description,
    alternates: {
      canonical: localePath(lang, `/blog/${post.canonicalSlug || slug}/`),
      languages: contentAlternates("blog", post.canonicalSlug || slug),
    },
    openGraph: {
      title,
      url: `${SITE_URL}${localePath(lang, `/blog/${post.canonicalSlug || slug}/`)}`,
      description,
      images: [{ url: imageUrl }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export async function generateStaticParams() {
  // Only real translations get a page (no English copies under /xx/).
  // getAllPosts("en") also lists alias slugs; hasTranslation resolves them.
  return NON_DEFAULT_LANGS.flatMap((lang) => {
    const slugs = new Set([
      ...getAllPosts("en").map((post) => post.slug),
      ...getAllPosts(lang).map((post) => post.slug),
    ]);
    return [...slugs]
      .filter((slug) => hasTranslation("blog", slug, lang))
      .map((slug) => ({ lang, slug }));
  });
}

export default async function TranslatedBlogDetailPage(props) {
  const params = await props.params;
  const { lang, slug } = params;

  if (!NON_DEFAULT_LANGS.includes(lang)) {
    notFound();
  }

  const post = getPostBySlug(slug, lang);
  const allPosts = getAllPosts(lang);

  if (!post) {
    notFound();
  }

  // Translated dates don't parse, so take the date from the EN post.
  const enPost = getPostBySlug(slug, "en");
  const canonicalUrl = `https://think4ever.com${localePath(lang, `/blog/${post.canonicalSlug || slug}/`)}`;
  const imageUrl = post.image
    ? post.image.startsWith("http") ? post.image : `https://think4ever.com${post.image}`
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd
        data={buildArticleLd({
          post,
          url: canonicalUrl,
          datePublished: toIsoDate(enPost?.date ?? post.date),
          image: imageUrl,
        })}
      />
      <JsonLd data={buildContentBreadcrumbDoc({ lang, hub: "blog", name: post.title, url: canonicalUrl })} />
      <Header />
      <main className="flex-grow bg-background py-8 md:py-12 relative z-10">
        <SectionCard>
          <Container className="mx-auto">
            <BlogDetailNav />
            <BlogArticle post={{ ...post, content: undefined }}>
              <BlogMarkdown content={post.content} currentLang={lang} />
            </BlogArticle>
            <BlogRecommendations posts={allPosts} currentPostId={post.id} />
          </Container>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}
