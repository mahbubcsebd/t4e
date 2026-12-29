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
import { contentAlternates, seoText } from "@/lib/contentSeo";
import { buildArticleLd, toIsoDate } from "@/lib/jsonLd";
import { buildContentBreadcrumbDoc } from "@/lib/breadcrumbLd";

export const dynamicParams = false;

export async function generateMetadata(props) {
  const params = await props.params;
  const { slug } = params;
  const post = getPostBySlug(slug, "en");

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
      canonical: `/blog/${post.canonicalSlug || slug}/`,
      languages: contentAlternates("blog", post.canonicalSlug || slug),
    },
    openGraph: {
      title,
      url: `${SITE_URL}/blog/${post.canonicalSlug || slug}/`,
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
  const posts = getAllPosts("en");
  const params = posts.map((post) => ({
    slug: post.slug,
  }));
  // Alias slugs are not built: .htaccess 301s them to the canonical article.
  return params;
}

export default async function BlogDetailPage(props) {
  const params = await props.params;
  const { slug } = params;
  const post = getPostBySlug(slug, "en");
  const allPosts = getAllPosts("en");

  if (!post) {
    notFound();
  }

  const canonicalUrl = `https://think4ever.com/blog/${post.canonicalSlug || slug}/`;
  const imageUrl = post.image
    ? post.image.startsWith("http") ? post.image : `https://think4ever.com${post.image}`
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <JsonLd
        data={buildArticleLd({
          post,
          url: canonicalUrl,
          datePublished: toIsoDate(post.date),
          image: imageUrl,
        })}
      />
      <JsonLd data={buildContentBreadcrumbDoc({ hub: "blog", name: post.title, url: canonicalUrl })} />
      <Header />
      <main className="flex-grow bg-background py-8 md:py-12 relative z-10">
        <SectionCard>
          <Container className="mx-auto">
            <BlogDetailNav />
            <BlogArticle post={{ ...post, content: undefined }}>
              <BlogMarkdown content={post.content} currentLang="en" />
            </BlogArticle>
            <BlogRecommendations posts={allPosts} currentPostId={post.id} />
          </Container>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}
