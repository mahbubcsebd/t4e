"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ZoomableImage } from "@/components/ZoomableImage";
import { webpOf } from "@/lib/optimizedImage";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/context/LanguageContext";
import { dateLocale } from "@/lib/i18n/config";

// ISO dates are UTC midnight; formatting in UTC keeps the day the same everywhere.
const formatDate = (iso, language) =>
  new Date(iso).toLocaleDateString(dateLocale(language), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

export const TutorialArticle = ({ tutorial, children }) => {
  const { t, language } = useLanguage();
  const [zoomedImgSrc, setZoomedImgSrc] = useState(null);

  // Dynamically query all images rendered via ReactMarkdown
  useEffect(() => {
    const proseEl = document.querySelector(".prose");
    if (!proseEl) return;

    const images = proseEl.querySelectorAll("img");
    const handleClick = (e) => {
      setZoomedImgSrc(e.target.src);
    };

    images.forEach((img) => {
      img.style.cursor = "zoom-in";
      img.classList.add(
        "transition-opacity",
        "duration-200",
        "hover:opacity-95",
        "rounded-xl",
        "shadow-sm",
        "border",
        "border-border/50",
      );
      img.addEventListener("click", handleClick);
    });

    return () => {
      images.forEach((img) => {
        img.removeEventListener("click", handleClick);
      });
    };
  }, [zoomedImgSrc]);

  return (
    <article className="relative rounded-xl p-5 sm:p-10 lg:p-16 shadow-sm border border-border/60 overflow-hidden">
      <div className="relative z-10">
        <div
          style={{ "--delay": "0.1s" }}
          className="animate-fade-up mb-10 text-center sm:text-start"
        >
          {tutorial.category && (
            <span className="inline-block px-3 py-1.5 bg-muted border border-border text-foreground text-[10px] font-extrabold tracking-widest rounded-full mb-6 uppercase shadow-sm">
              {tutorial.category}
            </span>
          )}
          <h1 className="text-3xl sm:text-3xl md:text-4xl font-extrabold text-foreground leading-[1.15] tracking-tight mb-8">
            {tutorial.title}
          </h1>

          {tutorial.date && (
            <time dateTime={tutorial.date} className="block text-sm font-medium text-muted-foreground">
              {formatDate(tutorial.date, language)}
            </time>
          )}

          {/* Meta */}
          {/* <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-8 gap-y-4 text-[13px] text-muted-foreground font-medium">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-foreground font-bold shadow-sm">
                {tutorial.author ? tutorial.author.charAt(0) : "T"}
              </div>
              <span className="text-foreground font-bold">
                {tutorial.author || "Think4Ever Team"}
              </span>
            </div>
            {(tutorial.date || tutorial.readTime) && (
              <div className="flex items-center gap-2">
                {tutorial.date && <span>{tutorial.date}</span>}
                {tutorial.date && tutorial.readTime && <span className="w-1.5 h-1.5 rounded-full bg-border" />}
                {tutorial.readTime && <span>{tutorial.readTime}</span>}
              </div>
            )}
          </div> */}
        </div>

        {/* Featured Image */}
        {!tutorial.hideThumbnail && tutorial.image && (
          <div
            style={{ "--delay": "0.2s" }}
            className="animate-fade-up mb-12 relative aspect-[2/1] overflow-hidden rounded-2xl border border-border/80 shadow-md group"
          >
            <ZoomableImage
              src={webpOf(tutorial.image)}
              alt={tutorial.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
          </div>
        )}

        {/* Article Content */}
        <div
          style={{ "--delay": "0.3s" }}
          className="animate-fade-up prose max-w-none prose-headings:text-foreground prose-headings:font-bold prose-p:text-[16px] prose-p:leading-loose prose-p:text-muted-foreground prose-strong:text-foreground prose-strong:font-bold prose-th:text-foreground prose-a:text-primary prose-a:font-semibold hover:prose-a:text-primary/80 prose-blockquote:border-s-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-e-lg prose-blockquote:text-foreground prose-blockquote:font-medium prose-blockquote:not-italic"
        >
          {children}
        </div>
      </div>

      {/* Global Dialog for content inline images */}
      <Dialog
        open={!!zoomedImgSrc}
        onOpenChange={(open) => !open && setZoomedImgSrc(null)}
      >
        <DialogContent
          className="max-w-[95vw] md:max-w-5xl bg-transparent border-0 shadow-none p-0 flex items-center justify-center focus:outline-none z-[100]"
          showCloseButton={false}
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">{t("blogPage.zoomedImage")}</DialogTitle>
          {zoomedImgSrc && (
            <div className="relative w-full h-[85vh] flex items-center justify-center">
              <Image
                src={zoomedImgSrc}
                alt={t("uiLabels.zoomedImage")}
                fill
                className="object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
};
