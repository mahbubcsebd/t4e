'use client';

import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import Link from '@/components/ui/AppLink';
import { FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import FooterAppBadges from '@/components/layout/FooterAppBadges';
import { CONSENT_OPEN_EVENT } from '@/lib/consent';

export default function Footer() {
  const { t, language } = useLanguage();

  const localizeHref = (href) => {
    if (!href || !href.startsWith('/')) return href;
    let normalized = href;
    if (!normalized.includes('#') && !normalized.includes('?') && !normalized.includes('.') && !normalized.endsWith('/')) {
      normalized += '/';
    }
    if (language === 'en') return normalized;
    return `/${language}${normalized}`;
  };

  return (
    <footer className="bg-background border-t border-border pt-16 max-md:pt-10 pb-8 max-md:pb-24 relative overflow-hidden">
      {/* Subtle gradient accent top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      {/* Background glow blobs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-md:gap-8 lg:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start gap-5">
            <Link
              href={localizeHref('/')}
              className="mb-1"
              aria-label={t('uiLabels.home')}
            >
              <Image
                src="/images/t4e-dark-logo.png"
                alt="Think4Ever"
                width={220}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-foreground/70 dark:text-foreground/80 text-sm leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 mt-1">
              <Link
                href="https://www.youtube.com/@Think4EverInc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-foreground/70 dark:text-foreground/80 hover:text-foreground hover:bg-muted hover:border-primary transition-all duration-300"
                aria-label={t('uiLabels.visitYoutube')}
              >
                <FaYoutube className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/think4ever-global-inc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center text-foreground/70 dark:text-foreground/80 hover:text-foreground hover:bg-muted hover:border-primary transition-all duration-300"
                aria-label={t('uiLabels.visitLinkedin')}
              >
                <FaLinkedinIn className="w-5 h-5" />
              </Link>
            </div>

            {/* App badges live here instead of the hero (all screen sizes) */}
            <div className="mt-2 w-full">
              <p className="mb-3 text-xs font-semibold text-foreground/70">
                {t('portalStart.installApp')}
              </p>
              <FooterAppBadges t={t} />
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Product Column */}
            <div className="flex flex-col gap-3 text-sm">
              <h2 className="text-foreground font-bold uppercase tracking-wider text-xs mb-2">
                {t('nav.product')}
              </h2>
              <Link
                href={localizeHref('/how-it-works')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.howItWorks')}
              </Link>
              <Link
                href={localizeHref('/code-to-design')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.codeToDesign')}
              </Link>
              <Link
                href={localizeHref('/design-to-code')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.designToCode')}
              </Link>
              <Link
                href="https://think4ever.com/docs/production_hardening/"
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.docsMenu.productionHardeningTitle')}
              </Link>
              <Link
                href={localizeHref('/marketplaces')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.marketplace')}
              </Link>
              <Link
                href={localizeHref('/integrations')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.integrations')}
              </Link>
              <Link
                href={localizeHref('/apps')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.apps', 'Apps')}
              </Link>
              <Link
                href={localizeHref('/price')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.pricing')}
              </Link>
            </div>

            {/* Resources Column */}
            <div className="flex flex-col gap-3 text-sm">
              <h2 className="text-foreground font-bold uppercase tracking-wider text-xs mb-2">
                {t('nav.resources')}
              </h2>
              <Link
                href={localizeHref('/resources/')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.library') === 'nav.library'
                  ? 'Resource Library'
                  : t('nav.library')}
              </Link>
              <Link
                href={localizeHref('/customers')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('uiLabels.customerStories')}
              </Link>
              <Link
                href={localizeHref('/showcase')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.showcase', 'Showcase')}
              </Link>
              <a
                href={localizeHref('/blog')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.blog')}
              </a>
              <Link
                href={localizeHref('/whats-new/')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.whatsNew', "What's new")}
              </Link>
              <Link
                href={localizeHref('/faq')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('footer.faq')}
              </Link>
              <a
                href={localizeHref('/tutorials/design-artifacts-guide/')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.tutorialsMenu.designArtifactsGuide.title')}
              </a>
              {/* <a
                href="https://think4ever.com/docs/onboarding/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('nav.docs')}
              </a> */}
              <Link
                href={localizeHref('/security')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('footer.trust')}
              </Link>
            </div>

            {/* Legal Column */}
            <div className="flex flex-col gap-3 text-sm">
              <h2 className="text-foreground font-bold uppercase tracking-wider text-xs mb-2">
                {t('footer.legal')}
              </h2>
              <Link
                href={localizeHref('/contact-us')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('footer.contact')}
              </Link>
              <Link
                href={localizeHref('/privacy-policy')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('footer.privacy')}
              </Link>
              <Link
                href={localizeHref('/terms-and-conditions')}
                className="text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('footer.terms')}
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
                className="cursor-pointer text-start text-foreground/70 dark:text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                {t('cookieConsent.settings')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 max-md:mt-8 pt-8 max-md:pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-foreground/85 max-md:text-center">
            <p className="font-medium">{t('footer.copyright')}</p>
            {/* Campaign trademark notice (Lovable / Emergent links on the home page) */}
            <p className="mt-1 text-foreground/70">{t('footer.trademark')}</p>
          </div>
          {/* Gradient badge */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted border border-border">
            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold text-foreground/70 dark:text-foreground/80">
              Think4Ever Global Inc.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
