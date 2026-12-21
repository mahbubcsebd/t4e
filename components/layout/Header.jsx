'use client';

import NewsTicker from '@/components/layout/NewsTicker';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
import { useAuthModal } from '@/context/AuthModalContext';
import Collapse from '@/components/ui/Collapse';
import LanguageCombobox from '@/components/layout/LanguageCombobox';
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  Code,
  Globe,
  Menu,
  Palette,
  Play,
  Puzzle,
  Rocket,
  Scale,
  Settings,
  Shield,
  Store,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import Image from 'next/image';
import Link from '@/components/ui/AppLink';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { focusHeroIdea } from '@/lib/heroFocus';

// Comparison page: English only, so it never gets a language prefix.
const COMPARE_HREF = '/resources/compare-ai-app-builders/';
// Docs live in a separate site (no language prefix).
const DOCS_HREF = 'https://think4ever.com/docs/';
const HARDENING_HREF = 'https://think4ever.com/docs/production_hardening/';
// Moved into the Product menu (home page simplification, Sunil 21 Dec 2026).
const PRODUCT_EXTRA_LINKS = [
  ['/marketplaces', 'nav.marketplace', Store],
  ['/integrations', 'nav.integrations', Puzzle],
  ['/apps', 'nav.apps', Terminal],
];

export default function Header() {
  const { t, language, setLanguage, availableLanguages, getLocalizedPathname } =
    useLanguage();
  const { openAuthModal } = useAuthModal();
  const pathname = usePathname();

  const handleLanguageChange = (newLangCode) => {
    setLanguage(newLangCode);
  };

  // Home: scroll to the hero idea box; elsewhere: open sign-up.
  const handleStartFree = () => {
    setMobileMenuOpen(false);
    if (!focusHeroIdea()) openAuthModal('signup');
  };

  const localizeHref = (href) => {
    if (!href || !href.startsWith('/')) return href;
    let normalized = href;
    if (
      !normalized.includes('#') &&
      !normalized.includes('?') &&
      !normalized.includes('.') &&
      !normalized.endsWith('/')
    ) {
      normalized += '/';
    }
    if (language === 'en') return normalized;
    return `/${language}${normalized}`;
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [mobileHowItWorksOpen, setMobileHowItWorksOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resourcesLinks = [
    {
      title: t('nav.library', 'Resource Library'),
      desc: t('nav.libraryDesc', 'Explore our collection of resources.'),
      href: localizeHref('/resources/'),
      icon: <Puzzle className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('resourcesPage.cardCaseStudiesTitle'),
      desc: t('resourcesPage.cardCaseStudiesDesc'),
      href: localizeHref('/customers'),
      icon: <Users className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docs', 'Docs'),
      desc: t('nav.docsDesc', 'Guides for every part of Think4Ever.'),
      href: DOCS_HREF,
      icon: <BookOpen className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.showcase', 'Showcase'),
      desc: t('nav.showcaseDesc', 'Real apps built with Think4Ever.'),
      href: localizeHref('/showcase/'),
      icon: <Briefcase className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.blog', 'Blog'),
      desc: t('nav.blogDesc', 'Read the latest news and articles.'),
      href: localizeHref('/blog'),
      icon: <Globe className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.compare'),
      desc: t('nav.compareDesc'),
      href: localizeHref(COMPARE_HREF),
      icon: <Scale className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.whatsNew', "What's new"),
      desc: t('nav.whatsNewDesc', 'Every new feature, month by month.'),
      href: localizeHref('/whats-new/'),
      icon: <Rocket className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.faq', 'FAQ'),
      desc: t('nav.faqDesc', 'Frequently asked questions.'),
      href: localizeHref('/faq'),
      icon: <Settings className="w-4 h-4 text-foreground" />,
    },
  ];

  return (
    <>
    <NewsTicker />
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-b ${
        scrolled
          ? 'bg-[#093cad]/95 backdrop-blur-xl border-white/10 shadow-lg'
          : 'bg-[#093cad] border-transparent shadow-none'
      }`}
    >
      <div
        className={`max-w-[1600px] mx-auto px-3 sm:px-5 lg:px-4 xl:px-6 2xl:px-8 flex items-center justify-between gap-2 lg:gap-3 xl:gap-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'h-16' : 'h-[70px] lg:h-[72px] xl:h-[76px]'
        }`}
      >
        {/* Brand Logo */}
        <Link
          href={localizeHref('/')}
          className="flex items-center gap-2 shrink-0"
          aria-label={t('uiLabels.home')}
        >
          <Image
            src="/images/t4e-logo.webp"
            alt="Think4Ever"
            width={260}
            height={80}
            loading="eager"
            className={`w-auto object-contain transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              scrolled
                ? 'h-9 lg:h-10 xl:h-12 2xl:h-14'
                : 'h-10 lg:h-11 xl:h-13 2xl:h-16'
            }`}
          />
        </Link>

        {/* Center Desktop Menu Items */}
        <nav className="header-nav hidden lg:flex items-center lg:gap-2.5 xl:gap-4 2xl:gap-6 text-[13px] xl:text-[14px] 2xl:text-[15px] font-semibold text-white/80">
          {/* Product Dropdown */}
          <div
            className="relative group"
            onMouseLeave={() => setHowItWorksOpen(false)}
          >
            <button
              onClick={() => setHowItWorksOpen(!howItWorksOpen)}
              onMouseEnter={() => setHowItWorksOpen(true)}
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-label={t('uiLabels.toggleMenu').replace('{menu}', t('nav.product', 'Product'))}
            >
              <span>{t('nav.product', 'Product')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div
              className={`absolute top-full start-0 w-64 bg-card rounded-2xl shadow-2xl border border-border py-2 transition-all duration-200 z-50 ${
                howItWorksOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2'
              }`}
            >
              <Link
                href={localizeHref('/how-it-works')}
                className="flex items-start gap-3 px-4 py-3 hover:bg-muted group/item transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                  <Play className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">
                    {t('nav.howItWorks')}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {t('nav.howItWorksDesc')}
                  </p>
                </div>
              </Link>
              <Link
                href={localizeHref('/code-to-design')}
                className="flex items-start gap-3 px-4 py-3 hover:bg-muted group/item transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                  <Code className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">
                    {t('nav.codeToDesign')}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {t(
                      'nav.codeToDesignDesc',
                      'Reverse engineer code to visuals',
                    )}
                  </p>
                </div>
              </Link>
              <Link
                href={localizeHref('/design-to-code')}
                className="flex items-start gap-3 px-4 py-3 hover:bg-muted group/item transition-colors"
              >
                <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                  <Palette className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">
                    {t('nav.designToCode')}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {t('nav.designToCodeDesc', 'Turn systems into actual code')}
                  </p>
                </div>
              </Link>
              <Link
                href={HARDENING_HREF}
                onClick={() => setHowItWorksOpen(false)}
                className="flex items-start gap-3 px-4 py-3 hover:bg-muted group/item transition-colors cursor-pointer"
              >
                <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                  <Shield className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">
                    {t('nav.docsMenu.productionHardeningTitle')}
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {t('nav.productionHardeningShort')}
                  </p>
                </div>
              </Link>
              {PRODUCT_EXTRA_LINKS.map(([href, labelKey, Icon]) => (
                <Link
                  key={href}
                  href={localizeHref(href)}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-muted group/item transition-colors"
                >
                  <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                    <Icon className="w-4 h-4 text-foreground" />
                  </div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">{t(labelKey)}</div>
                </Link>
              ))}
            </div>
          </div>
          {/* Resources Dropdown with chevron */}
          <div
            className="relative group"
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              onMouseEnter={() => setResourcesOpen(true)}
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-label={t('uiLabels.toggleMenu').replace('{menu}', t('nav.resources'))}
            >
              <span>{t('nav.resources')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 w-[260px] bg-card rounded-2xl shadow-2xl border border-border p-2 transition-all duration-200 z-50 grid grid-cols-1 gap-1 ${
                resourcesOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2'
              }`}
            >
              {resourcesLinks.map((res, idx) => (
                <a
                  key={idx}
                  href={res.href}
                  className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-muted group/item transition-colors"
                >
                  <div className="p-1.5 rounded-lg bg-muted border border-border/50 group-hover/item:bg-popover shrink-0 mt-0.5">
                    {res.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#09090d] group-hover/item:text-primary flex items-center gap-1">
                      <span>{res.title}</span>
                    </div>
                    <p className="text-[10px] text-[#71849c] leading-snug mt-0.5">
                      {res.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <Link
            href={localizeHref('/customers')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.customers', 'Customers')}
          </Link>
          <Link
            href={localizeHref('/price')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.pricing')}
          </Link>
        </nav>

        {/* Right Action Items */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          {/* Language Selector Dropdown */}
          <LanguageCombobox
            languages={availableLanguages}
            currentCode={language}
            getHref={(code) =>
              getLocalizedPathname ? getLocalizedPathname(code, pathname, language) : '#'
            }
            onSelect={handleLanguageChange}
            triggerLabel={t('uiLabels.selectLanguage')}
            searchLabel={t('uiLabels.searchLanguage')}
            emptyLabel={t('uiLabels.noLanguageFound')}
          />

          {/* Sign in text link */}
          <Button
            variant="ghost"
            onClick={() => openAuthModal('signin')}
            className="text-white hover:text-white hover:bg-white/10 font-medium px-2.5 xl:px-4 py-2 text-xs xl:text-sm h-8 xl:h-9 cursor-pointer"
          >
            {t('nav.signIn')}
          </Button>

          {/* Start free button */}
          <Button
            onClick={handleStartFree}
            className="bg-white text-[#093cad] hover:bg-gray-100 shadow-none font-bold px-3 xl:px-5 py-2 text-xs xl:text-sm h-8 xl:h-9 cursor-pointer"
          >
            {t('nav.startFree')}
          </Button>
        </div>

        {/* Mobile: Sign in + Start free on one line; language lives in the menu */}
        <div className="flex items-center gap-1 sm:gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => openAuthModal('signin')}
            className="h-11 whitespace-nowrap px-2 text-sm font-medium text-white hover:text-white/80 cursor-pointer"
          >
            {t('nav.signIn')}
          </button>
          <Button
            onClick={handleStartFree}
            className="bg-white text-[#093cad] hover:bg-gray-100 shadow-none font-bold px-3.5 sm:px-4 h-11 text-sm whitespace-nowrap cursor-pointer"
          >
            {t('nav.startFree')}
          </Button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-11 w-11 place-items-center text-white hover:text-white/80 transition-colors"
            aria-label={mobileMenuOpen ? t('uiLabels.closeMenu') : t('uiLabels.openMenu')}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Collapse open={mobileMenuOpen} className="lg:hidden bg-card" openClassName="border-b border-border">
<div className="px-6 py-4 flex flex-col gap-0 max-h-[calc(100vh-80px)] overflow-y-auto">
            <div className="flex flex-col gap-0">
              <button
                onClick={() => setMobileHowItWorksOpen(!mobileHowItWorksOpen)}
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-start py-2.5"
                aria-label={t('uiLabels.toggleMobileMenu').replace('{menu}', t('nav.product', 'Product'))}
              >
                <span>{t('nav.product', 'Product')}</span>
                <div className={`transition-transform duration-200 ${mobileHowItWorksOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileHowItWorksOpen}>
                    <div className="flex flex-col gap-3 ps-4 border-s-2 border-border/50 ms-1 pb-2 pt-1">
                      <Link
                        href={localizeHref('/how-it-works')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t('nav.howItWorks')}
                      </Link>
                      <Link
                        href={localizeHref('/code-to-design')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t('nav.codeToDesign')}
                      </Link>
                      <Link
                        href={localizeHref('/design-to-code')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t('nav.designToCode')}
                      </Link>
                      <Link
                        href={HARDENING_HREF}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        {t('nav.docsMenu.productionHardeningTitle')}
                      </Link>
                      {PRODUCT_EXTRA_LINKS.map(([href, labelKey]) => (
                        <Link
                          key={href}
                          href={localizeHref(href)}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          {t(labelKey)}
                        </Link>
                      ))}
                    </div>
</Collapse>
            </div>

            <div className="flex flex-col gap-0">
              <button
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-start py-2.5"
                aria-label={t('uiLabels.toggleMobileMenu').replace('{menu}', t('nav.resources'))}
              >
                <span>{t('nav.resources')}</span>
                <div className={`transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileResourcesOpen}>
                    <div className="flex flex-col gap-3 ps-4 border-s-2 border-border/50 ms-1 pb-2 pt-1">
                      {resourcesLinks.map((res) => (
                        <a
                          key={res.href}
                          href={res.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          {res.title}
                        </a>
                      ))}
                    </div>
</Collapse>
            </div>

            <div className="py-1 mb-2">
              <Link
                href={localizeHref('/customers')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.customers', 'Customers')}
              </Link>
              <Link
                href={localizeHref('/price')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.pricing')}
              </Link>
            </div>

            <div className="border-t border-border pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-[#314865]">
                <Globe className="w-4 h-4" aria-hidden="true" />
                {t('nav.language', 'Language')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {availableLanguages.map((lang) => (
                    <a
                      key={lang.code}
                      href={
                        getLocalizedPathname
                          ? getLocalizedPathname(lang.code, pathname, language)
                          : '#'
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        handleLanguageChange(lang.code);
                      }}
                      aria-current={language === lang.code ? 'true' : undefined}
                      aria-label={t('uiLabels.changeLanguage').replace('{language}', lang.name)}
                      className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border text-[13px] transition-colors ${
                        language === lang.code
                          ? 'border-primary bg-muted font-bold text-foreground'
                          : 'border-border font-medium text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {/* Flags come from another site: fetch them only once the menu is open. */}
                      {lang.flag && (
                        <span className="h-[13px] w-[18px] shrink-0">
                          {mobileMenuOpen && (
                            <Image
                              src={`https://flagcdn.com/w20/${lang.flag}.png`}
                              alt=""
                              width={18}
                              height={13}
                              unoptimized
                              className="w-[18px] h-[13px] rounded-sm shadow-[0_0_2px_rgba(0,0,0,0.2)] object-cover"
                            />
                          )}
                        </span>
                      )}
                      <span translate="no" lang={lang.htmlLang}>{lang.name}</span>
                    </a>
                  ))}
              </div>
            </div>

            <div className="pt-3 pb-2">
              <Button
                variant="outline"
                className="w-full min-h-11 text-center cursor-pointer"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAuthModal('signin');
                }}
              >
                {t('nav.signIn')}
              </Button>
            </div>
</div>
</Collapse>
    </header>
    </>
  );
}
