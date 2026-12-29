import { contentAlternates, hasTranslation, seoText } from "@/lib/contentSeo";
import { NON_DEFAULT_LANGS, localePath } from "@/lib/i18n/config";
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
import { buildArticleLd, toIsoDate } from "@/lib/jsonLd";
import { buildContentBreadcrumbDoc } from "@/lib/breadcrumbLd";
import { buildFaqLd, extractFaq } from "@/lib/faq";

export async function generateMetadata(props) {
  const params = await props.params;
  const { lang, slug } = params;

  if (!NON_DEFAULT_LANGS.includes(lang)) return {};

  const tutorial = getTutorialBySlug(slug, lang);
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
      canonical: localePath(lang, `/tutorials/${slug}/`),
      languages: contentAlternates("tutorials", slug),
    },
    openGraph: {
      title,
      url: `${SITE_URL}${localePath(lang, `/tutorials/${slug}/`)}`,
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
  // Only real translations get a page; English lives at /tutorials/<slug>/.
  return NON_DEFAULT_LANGS.flatMap((lang) =>
    getAllTutorials(lang, { includeUnlisted: true })
      .filter((tut) => hasTranslation("tutorials", tut.slug, lang))
      .map((tut) => ({ lang, slug: tut.slug })),
  );
}

export default async function TranslatedTutorialDetailPage(props) {
  const params = await props.params;
  const { lang, slug } = params;

  if (!NON_DEFAULT_LANGS.includes(lang)) {
    notFound();
  }

  const tutorial = getTutorialBySlug(slug, lang);
  const allTutorials = getAllTutorials(lang);

  if (!tutorial) {
    notFound();
  }

  const faqLd = buildFaqLd(extractFaq(tutorial.content));

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {faqLd && <JsonLd data={faqLd} />}
      <JsonLd
        data={buildArticleLd({
          post: { ...tutorial, lang },
          url: `https://think4ever.com${localePath(lang, `/tutorials/${slug}/`)}`,
          datePublished: toIsoDate(tutorial.date),
          type: "TechArticle",
        })}
      />
      <JsonLd data={buildContentBreadcrumbDoc({ lang, hub: "tutorials", name: tutorial.title, url: `https://think4ever.com${localePath(lang, `/tutorials/${slug}/`)}` })} />
      <Header />
      <main className="flex-grow bg-background py-8 md:py-12 relative z-10">
        <SectionCard>
          <Container className="mx-auto">
            <TutorialDetailNav />
            <TutorialArticle tutorial={{ ...tutorial, content: undefined }}>
              <TutorialMarkdown content={tutorial.content} currentLang={lang} />
            </TutorialArticle>
            <GoGuideCard slug={slug} lang={lang} />
            <TutorialRecommendations tutorials={allTutorials} currentTutorialId={tutorial.id} />
          </Container>
        </SectionCard>
      </main>
      <Footer />
    </div>
  );
}
