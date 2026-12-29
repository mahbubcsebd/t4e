import { getTutorialBySlug, getAllTutorials } from "@/lib/tutorials";
import { SITE_URL } from "@/lib/authors";
import { notFound } from "next/navigation";
import { TutorialDetailNav } from "@/components/sections/tutorials/TutorialDetailNav";
import { TutorialArticle } from "@/components/sections/tutorials/TutorialArticle";
import TutorialMarkdown from "@/components/sections/tutorials/TutorialMarkdown";
import { TutorialRecommendations } from "@/components/sections/tutorials/TutorialRecommendations";
import GoGuideCard from "@/components/sections/tutorials/GoGuideCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import JsonLd from "@/components/JsonLd";
import { contentAlternates, seoText } from "@/lib/contentSeo";
import { buildArticleLd, toIsoDate } from "@/lib/jsonLd";
import { buildContentBreadcrumbDoc } from "@/lib/breadcrumbLd";
import { buildFaqLd, extractFaq } from "@/lib/faq";

export async function generateMetadata(props) {
  const params = await props.params;
  const { slug } = params;
  const tutorial = getTutorialBySlug(slug, "en");

  if (!tutorial) return {};

  const { title, description } = seoText(tutorial, "Think4Ever Tutorials");
  const relativeImageUrl = tutorial.image || `/images/opengraph-image.jpg`;
  const imageUrl = relativeImageUrl.startsWith('http') 
    ? relativeImageUrl 
    : `https://think4ever.com${relativeImageUrl}`;

  return {
    title,
    description,
    ...(tutorial.unlisted && { robots: { index: false, follow: true } }),
    alternates: {
      canonical: `/tutorials/${slug}/`,
      languages: contentAlternates("tutorials", slug),
    },
    openGraph: {
      title,
      url: `${SITE_URL}/tutorials/${slug}/`,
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

export const dynamicParams = false;

export async function generateStaticParams() {
  const tutorials = getAllTutorials("en", { includeUnlisted: true });
  return tutorials.map((tut) => ({
    slug: tut.slug,
  }));
}

export default async function TutorialDetailPage(props) {
  const params = await props.params;
  const { slug } = params;
  const tutorial = getTutorialBySlug(slug, "en");
  const allTutorials = getAllTutorials("en");

  if (!tutorial) {
    notFound();
  }

  const faqLd = buildFaqLd(extractFaq(tutorial.content));

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {faqLd && <JsonLd data={faqLd} />}
      <JsonLd
        data={buildArticleLd({
          post: { ...tutorial, lang: "en" },
          url: `https://think4ever.com/tutorials/${slug}/`,
          datePublished: toIsoDate(tutorial.date),
          type: "TechArticle",
        })}
      />
      <JsonLd data={buildContentBreadcrumbDoc({ hub: "tutorials", name: tutorial.title, url: `https://think4ever.com/tutorials/${slug}/` })} />
      <Header />
      <main className="flex-grow bg-background py-8 md:py-12 relative z-10">
        <SectionCard>
          <Container className="mx-auto">
            <TutorialDetailNav />
            <TutorialArticle tutorial={{ ...tutorial, content: undefined }}>
              <TutorialMarkdown content={tutorial.content} currentLang="en" />
            </TutorialArticle>
            <GoGuideCard slug={slug} lang="en" />
            <TutorialRecommendations tutorials={allTutorials} currentTutorialId={tutorial.id} />
          </Container>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}
