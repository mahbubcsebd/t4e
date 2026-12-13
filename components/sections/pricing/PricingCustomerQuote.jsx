"use client";

import React from "react";
import Link from "@/components/ui/AppLink";
import SectionCard from "@/components/layout/SectionCard";
import Container from "@/components/layout/Container";
import { Quote, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/i18n/config";

export default function PricingCustomerQuote() {
  const { t, language } = useLanguage();
  return (
    <section className="py-6 md:py-8">
      <SectionCard>
        <Container className="bg-white border border-border/80 rounded-2xl p-6 sm:p-8 md:p-10 shadow-xs">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="w-8 h-8 text-primary/30 mx-auto mb-3" />
            <blockquote className="text-base sm:text-lg md:text-xl font-medium text-foreground leading-relaxed italic mb-4">
              &ldquo;{t("pricingPage.customerQuote.quote")}&rdquo;
            </blockquote>
            <figcaption className="text-xs sm:text-sm text-foreground/75 mb-4">
              <strong className="text-foreground font-bold">{t("pricingPage.customerQuote.author")}</strong>, {t("pricingPage.customerQuote.role")}
            </figcaption>
            <div>
              <Link
                href={localePath(language, "/customers/ey/")}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                {t("pricingPage.customerQuote.link")}
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </Container>
      </SectionCard>
    </section>
  );
}
