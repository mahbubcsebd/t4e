"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "@/components/ui/AppLink";
import { useLanguage } from "@/context/LanguageContext";
import { Play, BookOpen, Layers, Scale } from "lucide-react";
import VideoModal from "@/components/ui/VideoModal";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/layout/SectionHeading";

const COMPARE_HREF = "/resources/compare-ai-app-builders/";

export default function ResourceGrid() {
  const { t, language } = useLanguage();
  
  const localizeHref = (href) => language === "en" ? href : `/${language}${href}`;

  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoId, setVideoId] = useState("");

  return (
    <section className="py-6 md:py-8 lg:py-12 bg-background border-b border-border"
      id="resources"
    >
      {/* Hero Banner (Outside SectionCard) */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8 md:mb-12">
        <span className="inline-block text-xs font-bold text-foreground bg-muted px-2.5 py-1 rounded-full uppercase tracking-wider mb-4">
          {t("resourcesPage.heroEyebrow")}
        </span>

        <h1 className="max-w-[750px] mx-auto text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-[1.15] mb-6">
          {t("resourcesPage.heroTitlePrefix")}
          <span className="text-primary decoration-[#07A7E1]/30">
            {t("resourcesPage.heroTitleHighlight")}
          </span>
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {t("resourcesPage.heroSubtitle")}
        </p>
      </div>

      <SectionCard>
        <Container>
          <div className="space-y-16 relative z-10">
            {/* Product Videos */}
            <div id="videos">
              <div className="mb-8 text-center sm:text-start">
                <span className="text-xs font-bold text-foreground uppercase tracking-wider block mb-1">
                  {t("resourcesPage.videosEyebrow")}
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  {t("resourcesPage.videosTitle")}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                  {t("resourcesPage.videosSubtitle")}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Video 1 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.video1Type")}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.video1Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t("resourcesPage.video1Desc")}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setVideoId("FY68DuwOf4Q");
                        setIsVideoOpen(true);
                      }}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-foreground bg-primary/5 hover:bg-muted px-4 py-2.5 rounded-full transition-colors focus:outline-none w-max border border-border"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t("resourcesPage.video1Link")}</span>
                    </button>
                  </div>
                </div>

                {/* Video 2 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.video2Type")}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.video2Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t("resourcesPage.video2Desc")}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setVideoId("Lq-vza9_CzI");
                        setIsVideoOpen(true);
                      }}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-foreground bg-primary/5 hover:bg-muted px-4 py-2.5 rounded-full transition-colors focus:outline-none w-max border border-border"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{t("resourcesPage.video2Link")}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Thinking & White Papers */}
            <div id="guides" className="pt-8 border-t border-border/50">
              <div className="mb-8 text-center sm:text-start">
                <span className="text-xs font-bold text-foreground uppercase tracking-wider block mb-1">
                  {t("resourcesPage.thinkingEyebrow")}
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  {t("resourcesPage.thinkingTitle")}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Guide 1 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.guide1Type")}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.guide1Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t("resourcesPage.guide1Desc")}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/")}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t("resourcesPage.guide1Link")}</span>
                    </a>
                  </div>
                </div>

                {/* Guide 2 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.guide2Type")}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.guide2Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t("resourcesPage.guide2Desc")}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/")}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <Layers className="w-4 h-4" />
                      <span>{t("resourcesPage.guide2Link")}</span>
                    </a>
                  </div>
                </div>

                {/* Customer Stories Card */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t('resourcesPage.cardCaseStudiesType')}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t('resourcesPage.cardCaseStudiesTitle')}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t('resourcesPage.cardCaseStudiesDesc')}
                      </p>
                    </div>
                    <Link
                      href={localizeHref("/customers/")}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t('resourcesPage.cardCaseStudiesLink')}</span>
                    </Link>
                  </div>
                </div>

                {/* Compare Card (static HTML page, plain anchor) */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t('resourcesPage.cardCompareType')}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t('nav.compare')}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t('nav.compareDesc')}
                      </p>
                    </div>
                    <Link
                      href={localizeHref(COMPARE_HREF)}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <Scale className="w-4 h-4" />
                      <span>{t('resourcesPage.cardCompareLink')}</span>
                    </Link>
                  </div>
                </div>

                {/* Guide 3: Putting the Blueprint to Work */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div className="relative w-full h-44 overflow-hidden bg-muted">
                    <Image
                      src="/images/tutorials/design-artifacts-guide/concept-ready.jpg"
                      alt={t('nav.tutorialsMenu.designArtifactsGuide.title')}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t('resourcesPage.blueprintType')}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t('nav.tutorialsMenu.designArtifactsGuide.title')}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t('resourcesPage.blueprintDesc')}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/tutorials/design-artifacts-guide/")}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t('resourcesPage.blueprintLink')}</span>
                    </a>
                  </div>
                </div>

                {/* Guide 4: How to use the Marketplace */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                  <div className="relative w-full h-44 overflow-hidden bg-muted">
                    <Image
                      src="/images/tutorials/think4ever-marketplace/marketplace-1.jpg"
                      alt={t('nav.tutorialsMenu.howToUseMarketplace.title')}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t('resourcesPage.blueprintType')}
                      </span>
                      <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t('nav.tutorialsMenu.howToUseMarketplace.title')}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                        {t('nav.tutorialsMenu.howToUseMarketplace.desc')}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/tutorials/how-to-use-the-marketplace/")}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors w-max"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t('resourcesPage.blueprintLink')}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Perspectives */}
            <div className="pt-8 border-t border-border/50">
              <div className="mb-8 text-center sm:text-start">
                <span className="text-xs font-bold text-foreground uppercase tracking-wider block mb-1">
                  {t("resourcesPage.perspEyebrow")}
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  {t("resourcesPage.perspTitle")}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Perspective 1 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.card1Type")}
                      </span>
                      <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.card1Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        {t("resourcesPage.card1Desc")}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/blog/think4ever-approach-vs-vibe-coding/")}
                      className="mt-auto text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {t("resourcesPage.card1Link")}
                    </a>
                  </div>
                </div>

                {/* Perspective 2 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.card2Type")}
                      </span>
                      <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.card2Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        {t("resourcesPage.card2Desc")}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/blog/architecture-first-agentic-development-with-think4ever/")}
                      className="mt-auto text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {t("resourcesPage.card2Link")}
                    </a>
                  </div>
                </div>

                {/* Perspective 3 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.card3Type")}
                      </span>
                      <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.card3Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        {t("resourcesPage.card3Desc")}
                      </p>
                    </div>
                    <Link
                      href={localizeHref("/how-it-works/")}
                      className="mt-auto text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {t("resourcesPage.card3Link")}
                    </Link>
                  </div>
                </div>

                {/* Perspective 4 */}
                <div className="shadow-sm relative bg-card/80 backdrop-blur-xl border border-border/60 rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between group overflow-hidden translate-y-0 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col h-full">
                    <div>
                      <span className="text-[10px] font-extrabold text-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4 border border-border">
                        {t("resourcesPage.card4Type")}
                      </span>
                      <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                        {t("resourcesPage.card4Title")}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        {t("resourcesPage.card4Desc")}
                      </p>
                    </div>
                    <a
                      href={localizeHref("/blog/code-visualization-real-codebases/")}
                      className="mt-auto text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                    >
                      {t("resourcesPage.card4Link")}
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </Container>
      </SectionCard>

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoId={videoId}
      />
    </section>
  );
}
