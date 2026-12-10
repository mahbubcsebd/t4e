'use client';

import NewsTicker from '@/components/layout/NewsTicker';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
import { useAuthModal } from '@/context/AuthModalContext';
import Collapse from '@/components/ui/Collapse';
import {
  BookOpen,
  Briefcase,
  ChevronDown,
  Code,
  FolderPlus,
  GitBranch,
  Globe,
  Menu,
  Palette,
  Play,
  Puzzle,
  Rocket,
  ScanSearch,
  Settings,
  Shield,
  Store,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import Image from 'next/image';
import Link from '@/components/ui/AppLink';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const HIGHLIGHT_COLOR = '#E8541A';

function HighlightedTitle({ title, word }) {
  const index = word ? title.indexOf(word) : -1;
  if (index === -1) return title;
  return (
    <>
      {title.slice(0, index)}
      <span style={{ color: HIGHLIGHT_COLOR }}>{word}</span>
      {title.slice(index + word.length)}
    </>
  );
}

export default function Header() {
  const { t, language, setLanguage, availableLanguages, getLocalizedPathname } =
    useLanguage();
  const { openAuthModal } = useAuthModal();
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (newLangCode) => {
    setLanguage(newLangCode);
    setLangDropdownOpen(false);
  };

  const scrollToHandoff = (closeMenu) => {
    if (closeMenu) closeMenu();
    const isHome = pathname === '/' || pathname === `/${language}`;
    if (isHome) {
      const el = document.getElementById('reviewed-handoff');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/#reviewed-handoff');
    }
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
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [howItWorksOpen, setHowItWorksOpen] = useState(false);
  const [mobileHowItWorksOpen, setMobileHowItWorksOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [mobileDocsOpen, setMobileDocsOpen] = useState(false);
  const [tutorialsOpen, setTutorialsOpen] = useState(false);
  const [mobileTutorialsOpen, setMobileTutorialsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopLangDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const isOutsideDesktop =
        desktopLangDropdownRef.current &&
        !desktopLangDropdownRef.current.contains(event.target);

      if (isOutsideDesktop) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentLang =
    availableLanguages.find((l) => l.code === language) ||
    availableLanguages[0];

  const resourcesLinks = [
    {
      title: t('nav.library', 'Resource Library'),
      desc: t('nav.libraryDesc', 'Explore our collection of resources.'),
      href: localizeHref('/resources/'),
      icon: <Puzzle className="w-4 h-4 text-foreground" />,
    },
    {
      title: 'Customer stories',
      desc: 'How EY, YogiFi, Insignian Homes and a security analyst design before they build with Think4Ever.',
      href: localizeHref('/customers'),
      icon: <Users className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.blog', 'Blog'),
      desc: t('nav.blogDesc', 'Read the latest news and articles.'),
      href: localizeHref('/blog'),
      icon: <Globe className="w-4 h-4 text-foreground" />,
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

  const docsLinks = [
    {
      title: t('nav.docsMenu.onboardingTitle', 'Customer Onboarding'),
      desc: t(
        'nav.docsMenu.onboardingDesc',
        '1 - Get Started with Think4ever.',
      ),
      href: 'https://think4ever.com/docs/onboarding/',
      icon: <Rocket className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.designerTitle', 'Think4ever Designer'),
      desc: t('nav.docsMenu.designerDesc', '7 - Learn how to map systems.'),
      href: 'https://think4ever.com/docs/introduction/',
      icon: <Palette className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.workspaceTitle', 'Customer Workspace'),
      desc: t('nav.docsMenu.workspaceDesc', '2 - Managing your Workspace'),
      href: 'https://think4ever.com/docs/portal/workspace/',
      icon: <Briefcase className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.developerTitle', 'Think4ever Developer'),
      desc: t(
        'nav.docsMenu.developerDesc',
        '8 - Technical guide for developers.',
      ),
      href: 'https://think4ever.com/docs/dev/developer_mode/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.createProjectTitle', 'Build a New Project'),
      desc: t('nav.docsMenu.createProjectDesc', '3 - Create your new project.'),
      href: 'https://think4ever.com/docs/create_project/',
      icon: <FolderPlus className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.mcpTitle', 'Think MCP'),
      desc: t('nav.docsMenu.mcpDesc', '9 - Claude, Codex and Cursor.'),
      href: 'https://think4ever.com/docs/think_mcp/',
      icon: <Puzzle className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.docsMenu.reverseEngTitle',
        'Reverse Engineering an existing Project',
      ),
      desc: t(
        'nav.docsMenu.reverseEngDesc',
        '4 - Import your existing codebase.',
      ),
      href: 'https://think4ever.com/docs/analyze_code/',
      icon: <Settings className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.gapAnalysisTitle', 'Gap Analysis'),
      desc: t(
        'nav.docsMenu.gapAnalysisDesc',
        '10 - See what is built and what is missing.',
      ),
      href: 'https://think4ever.com/docs/gap_analysis/',
      icon: <ScanSearch className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.productionHardeningTitle', 'Production Hardening'),
      desc: t(
        'nav.docsMenu.productionHardeningDesc',
        "5 - Assess your project's production readiness.",
      ),
      href: 'https://think4ever.com/docs/production_hardening/',
      icon: <Shield className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.apiTitle', 'Think API'),
      desc: t('nav.docsMenu.apiDesc', '11 - Programmatically manage tokens.'),
      href: 'https://think4ever.com/docs/think_api/',
      icon: <Terminal className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.marketplaceTitle', 'Marketplace'),
      desc: t(
        'nav.docsMenu.marketplaceDesc',
        '6 - Find freelancers, hire, or get hired.',
      ),
      href: 'https://think4ever.com/docs/portal/marketplace/',
      icon: <Store className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.portalTitle', 'Think4ever Portal'),
      desc: t('nav.docsMenu.portalDesc', '12 - Manage your team dashboard'),
      href: 'https://think4ever.com/docs/portal/dashboard/',
      icon: <Users className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.vscodeTitle', 'VS Code Plugin'),
      desc: t('nav.docsMenu.vscodeDesc', '13 - Access T4E inside VS Code.'),
      href: 'https://think4ever.com/docs/dev/vs_code_integration/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t('nav.docsMenu.versionControlTitle', 'Version Control'),
      desc: t(
        'nav.docsMenu.versionControlDesc',
        '14 - Connect a repository and work with branches.',
      ),
      href: 'https://think4ever.com/docs/version_control/',
      icon: <GitBranch className="w-4 h-4 text-foreground" />,
    },
  ];

  const tutorialsLinks = [
    // {
    //   title: t('nav.tutorialsMenu.howToUseMarketplace.title', 'How to use the Marketplace'),
    //   desc: t('nav.tutorialsMenu.howToUseMarketplace.desc', 'Hire freelancers or find work'),
    //   href: '/tutorials/how-to-use-the-marketplace',
    //   icon: <BookOpen className="w-4 h-4 text-foreground" />,
    // },
    {
      title: t(
        'nav.tutorialsMenu.designInThink.title',
        'Design in Think, Code in Claude',
      ),
      desc: t(
        'nav.tutorialsMenu.designInThink.desc',
        'Connect Claude Code and build your project',
      ),
      href: '/tutorials/how-to-design-in-think/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.designInThinkCodex.title',
        'Design in Think, Code in Codex',
      ),
      desc: t(
        'nav.tutorialsMenu.designInThinkCodex.desc',
        'Connect OpenAI Codex and build your project',
      ),
      href: '/tutorials/design-in-think-code-in-codex/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.vibeCodedProductionReady.title',
        'Make Vibe-Coded Apps Production Ready',
      ),
      desc: t(
        'nav.tutorialsMenu.vibeCodedProductionReady.desc',
        'Harden and audit AI-generated code for enterprise',
      ),
      href: '/tutorials/make-vibe-coded-applications-production-ready/',
      icon: <Shield className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.addCoDevelopers.title',
        'Add Co-developers and Collaborators',
      ),
      desc: t(
        'nav.tutorialsMenu.addCoDevelopers.desc',
        'Add team members as company users',
      ),
      href: '/tutorials/add-co-developers-and-collaborators/',
      icon: <Users className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.turnExistingCode.title',
        'Turn Existing Code into a Living Blueprint',
      ),
      desc: t(
        'nav.tutorialsMenu.turnExistingCode.desc',
        'Analyze your repository and create design artifacts',
      ),
      href: '/tutorials/turn-existing-code-into-a-living-blueprint/',
      icon: <BookOpen className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.buildFromIntent.title',
        'Build an Application from Intent',
      ),
      desc: t(
        'nav.tutorialsMenu.buildFromIntent.desc',
        'Start from a business outcome to build an app',
      ),
      href: '/tutorials/build-an-application-from-intent-in-think4ever/',
      icon: <Puzzle className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.designArtifactsGuide.title',
        'Put the Blueprint to Work',
      ),
      desc: t(
        'nav.tutorialsMenu.designArtifactsGuide.desc',
        'How to use Think4Ever design artifacts across the SDLC',
      ),
      href: '/tutorials/design-artifacts-guide/',
      icon: <BookOpen className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.moveRocketApp.title',
        'Move Your Rocket App to Think4Ever',
      ),
      desc: t(
        'nav.tutorialsMenu.moveRocketApp.desc',
        'Bring your Rocket code and publish it before Dec 31',
      ),
      href: '/tutorials/move-your-rocket-app-to-think4ever/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.moveEmergentApp.title',
        'Move Your Emergent App to Think4Ever and generate a Production Hardening report',
      ),
      desc: t(
        'nav.tutorialsMenu.moveEmergentApp.desc',
        'Bring your Emergent code into the Think4Ever Platform',
      ),
      highlightWord: 'Emergent',
      href: '/tutorials/move-your-emergent-app-to-think4ever/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.moveAnythingApp.title',
        'Move Your Anything App to Think4Ever',
      ),
      desc: t(
        'nav.tutorialsMenu.moveAnythingApp.desc',
        'Bring your Anything app and its Postgres records over',
      ),
      highlightWord: 'Anything',
      href: '/tutorials/move-your-anything-app-to-think4ever/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.moveLovableApp.title',
        'Move Your Lovable App to Think4Ever and generate a Production Hardening report',
      ),
      desc: t(
        'nav.tutorialsMenu.moveLovableApp.desc',
        'Bring your Lovable project over, hosting included',
      ),
      highlightWord: 'Lovable',
      href: '/tutorials/move-your-lovable-app-to-think4ever/',
      icon: <Code className="w-4 h-4 text-foreground" />,
    },
    {
      title: t(
        'nav.tutorialsMenu.postQuantumMigration.title',
        'Post-Quantum Security Migration',
      ),
      desc: t(
        'nav.tutorialsMenu.postQuantumMigration.desc',
        'Find and replace quantum-vulnerable cryptography',
      ),
      href: '/tutorials/post-quantum-security-migration/',
      icon: <Shield className="w-4 h-4 text-foreground" />,
    },
  ];

  return (
    <>
    <NewsTicker placement="header" />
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
          aria-label="Think4Ever Home"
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
              aria-label="Toggle Product menu"
            >
              <span>{t('nav.product', 'Product')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div
              className={`absolute top-full left-0 w-64 bg-card rounded-2xl shadow-2xl border border-border py-2 transition-all duration-200 z-50 ${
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
                href="/#reviewed-handoff"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHandoff(() => setHowItWorksOpen(false));
                }}
                className="flex items-start gap-3 px-4 py-3 hover:bg-muted group/item transition-colors cursor-pointer"
              >
                <div className="p-1.5 rounded-lg bg-muted border border-border group-hover/item:bg-card shrink-0">
                  <Shield className="w-4 h-4 text-foreground" />
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground group-hover/item:text-primary">
                    Production Hardening
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    Audit & fix AI-generated code
                  </p>
                </div>
              </Link>
            </div>
          </div>
          <Link
            href={localizeHref('/marketplaces')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.marketplace', 'Marketplace')}
          </Link>
          <Link
            href={localizeHref('/integrations')}
            className="hidden min-[1700px]:inline hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.integrations')}
          </Link>
          <Link
            href={localizeHref('/apps')}
            className="hidden min-[1700px]:inline hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.apps', 'Apps')}
          </Link>
          {/* Resources Dropdown with chevron */}
          <div
            className="relative group"
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              onMouseEnter={() => setResourcesOpen(true)}
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-label="Toggle Resources menu"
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

          {/* Docs Dropdown */}
          <div
            className="relative group"
            onMouseLeave={() => setDocsOpen(false)}
          >
            <button
              onClick={() => setDocsOpen(!docsOpen)}
              onMouseEnter={() => setDocsOpen(true)}
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-label="Toggle Docs menu"
            >
              <span>{t('nav.docs', 'Docs')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div
              className={`absolute top-full -right-24 xl:left-1/2 xl:-translate-x-1/2 xl:right-auto w-[520px] xl:w-[580px] 2xl:w-[590px] bg-card rounded-2xl shadow-2xl border border-border p-3 transition-all duration-200 z-50 grid grid-cols-2 gap-2 ${
                docsOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2'
              }`}
            >
              {docsLinks.map((doc, idx) => (
                <Link
                  key={idx}
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-muted group/item transition-colors"
                >
                  <div className="p-1.5 rounded-lg bg-muted border border-border/50 group-hover/item:bg-popover shrink-0 mt-0.5">
                    {doc.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-primary flex items-center gap-1">
                      <span>{doc.title}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">
                      {doc.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Tutorials Dropdown */}
          <div
            className="relative group"
            onMouseLeave={() => setTutorialsOpen(false)}
          >
            <button
              onClick={() => setTutorialsOpen(!tutorialsOpen)}
              onMouseEnter={() => setTutorialsOpen(true)}
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-label="Toggle Tutorials menu"
            >
              <span>{t('nav.tutorialsMenu.title', 'Tutorials')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div
              className={`absolute top-full right-0 xl:right-[-60px] 2xl:left-1/2 2xl:-translate-x-1/2 2xl:right-auto w-[520px] xl:w-[580px] 2xl:w-[590px] bg-card rounded-2xl shadow-2xl border border-border p-3 transition-all duration-200 z-50 grid grid-cols-2 gap-2 ${
                tutorialsOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2'
              }`}
            >
              {tutorialsLinks.map((tut, idx) => (
                <a
                  key={idx}
                  href={localizeHref(tut.href)}
                  className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-muted group/item transition-colors"
                >
                  <div className="p-1.5 rounded-lg bg-muted border border-border/50 group-hover/item:bg-popover shrink-0 mt-0.5">
                    {tut.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-primary flex items-center gap-1">
                      <span><HighlightedTitle title={tut.title} word={tut.highlightWord} /></span>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-snug mt-0.5">
                      {tut.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <Link
            href={localizeHref('/price')}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.pricing')}
          </Link>
          <Link
            href={localizeHref('/customers')}
            className="hidden min-[1700px]:inline hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.customers', 'Customers')}
          </Link>
          <Link
            href={localizeHref('/showcase')}
            className="hidden min-[1700px]:inline hover:text-white transition-colors whitespace-nowrap"
          >
            {t('nav.showcase', 'Showcase')}
          </Link>
          {/* More dropdown (below 1700px) */}
          <div className="relative group min-[1700px]:hidden">
            <button
              className="flex items-center gap-1 hover:text-white transition-colors py-2 whitespace-nowrap"
              aria-haspopup="true"
            >
              <span>{t('nav.more', 'More')}</span>
              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/80 group-hover:text-white group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full right-0 w-[200px] bg-card rounded-2xl shadow-2xl border border-border p-2 z-50 flex flex-col opacity-0 invisible -translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200">
              {[
                ['/integrations', t('nav.integrations')],
                ['/apps', t('nav.apps', 'Apps')],
                ['/customers', t('nav.customers', 'Customers')],
                ['/showcase', t('nav.showcase', 'Showcase')],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={localizeHref(href)}
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-[#09090d] hover:bg-muted hover:text-primary transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Right Action Items */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          {/* Language Selector Dropdown */}
          <div className="relative" ref={desktopLangDropdownRef}>
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 text-[13px] xl:text-[14px] 2xl:text-[15px] font-medium text-white/90 hover:text-white transition-colors py-2 px-1"
              aria-label="Select language"
            >
              <Globe className="w-4 h-4 text-white/90" />
              <span
                className="uppercase text-white font-semibold"
                translate="no"
              >
                {currentLang.code}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/90 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              className={`absolute right-0 top-full mt-1 w-36 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-border py-2 z-50 transition-all duration-200 ${
                langDropdownOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-2'
              }`}
            >
              {availableLanguages
                .filter((l) => !l.hidden)
                .map((lang) => {
                  const targetHref = getLocalizedPathname
                    ? getLocalizedPathname(lang.code, pathname, language)
                    : '#';
                  return (
                    <a
                      key={lang.code}
                      href={targetHref}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLanguageChange(lang.code);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2 text-[13px] transition-colors ${
                        language === lang.code
                          ? 'text-foreground font-bold bg-muted'
                          : 'text-muted-foreground font-medium hover:text-foreground hover:bg-muted'
                      }`}
                      aria-label={`Change language to ${lang.name}`}
                    >
                      <div className="flex items-center gap-2">
                        <Image
                          src={`https://flagcdn.com/w20/${lang.code === 'en' ? 'us' : lang.code}.png`}
                          alt={lang.name}
                          width={18}
                          height={13}
                          unoptimized
                          className="w-[18px] h-[13px] shadow-[0_0_2px_rgba(0,0,0,0.2)] object-cover"
                        />
                        <span translate="no">{lang.name}</span>
                      </div>
                      {language === lang.code && (
                        <span className="text-primary text-xs">✓</span>
                      )}
                    </a>
                  );
                })}
            </div>
          </div>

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
            onClick={() => openAuthModal('signup')}
            className="bg-white text-[#093cad] hover:bg-gray-100 shadow-none font-bold px-3 xl:px-5 py-2 text-xs xl:text-sm h-8 xl:h-9 cursor-pointer"
          >
            {t('nav.startFree')}
          </Button>
        </div>

        {/* Mobile: Start free always visible; language + Sign in live in the menu */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:hidden">
          <Button
            onClick={() => openAuthModal('signup')}
            className="bg-white text-[#093cad] hover:bg-gray-100 shadow-none font-bold px-4 h-11 text-sm cursor-pointer"
          >
            {t('nav.startFree')}
          </Button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-11 w-11 place-items-center text-white hover:text-white/80 transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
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
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-left py-2.5"
                aria-label="Toggle mobile Product menu"
              >
                <span>{t('nav.product', 'Product')}</span>
                <div className={`transition-transform duration-200 ${mobileHowItWorksOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileHowItWorksOpen}>
                    <div className="flex flex-col gap-3 pl-4 border-l-2 border-border/50 ml-1 pb-2 pt-1">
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
                        href="/#reviewed-handoff"
                        onClick={(e) => {
                          e.preventDefault();
                          const isHome =
                            pathname === '/' || pathname === `/${language}`;
                          if (isHome) {
                            setMobileMenuOpen(false);
                            setTimeout(() => {
                              const el =
                                document.getElementById('reviewed-handoff');
                              if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }, 300);
                          } else {
                            setMobileMenuOpen(false);
                            router.push('/#reviewed-handoff');
                          }
                        }}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        Production Hardening
                      </Link>
                    </div>
</Collapse>
            </div>

            <div className="py-1">
              <Link
                href={localizeHref('/marketplaces')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.marketplace', 'Marketplace')}
              </Link>
              <Link
                href={localizeHref('/integrations')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.integrations')}
              </Link>
              <Link
                href={localizeHref('/apps')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.apps', 'Apps')}
              </Link>
            </div>

            <div className="flex flex-col gap-0">
              <button
                onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-left py-2.5"
                aria-label="Toggle mobile Resources menu"
              >
                <span>{t('nav.resources')}</span>
                <div className={`transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileResourcesOpen}>
                    <div className="flex flex-col gap-3 pl-4 border-l-2 border-border/50 ml-1 pb-2 pt-1">
                      {/* Resource Library link removed per request */}
                      <Link
                        href={localizeHref('/customers')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        Customer stories
                      </Link>
                      <a
                        href={localizeHref('/blog/')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t('nav.blog')}
                      </a>
                      <Link
                        href={localizeHref('/whats-new/')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        {t('nav.whatsNew', "What's new")}
                      </Link>
                      <Link
                        href={localizeHref('/faq/')}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        FAQ
                      </Link>
                    </div>
</Collapse>
            </div>

            <div className="flex flex-col gap-0">
              <button
                onClick={() => setMobileDocsOpen(!mobileDocsOpen)}
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-left py-2.5"
                aria-label="Toggle mobile Docs menu"
              >
                <span>{t('nav.docs')}</span>
                <div className={`transition-transform duration-200 ${mobileDocsOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileDocsOpen}>
                    <div className="flex flex-col gap-3 pl-4 border-l-2 border-border/50 ml-1 pb-2 pt-1">
                      {docsLinks.map((doc, idx) => (
                        <Link
                          key={idx}
                          href={doc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          <span>{doc.title}</span>
                        </Link>
                      ))}
                    </div>
</Collapse>
            </div>

            <div className="flex flex-col gap-0">
              <button
                onClick={() => setMobileTutorialsOpen(!mobileTutorialsOpen)}
                className="flex items-center justify-between text-[15px] font-semibold text-[#314865] w-full text-left py-2.5"
                aria-label="Toggle mobile Tutorials menu"
              >
                <span>{t('nav.tutorialsMenu.title', 'Tutorials')}</span>
                <div className={`transition-transform duration-200 ${mobileTutorialsOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
</div>
              </button>
              <Collapse open={mobileTutorialsOpen}>
                    <div className="flex flex-col gap-3 pl-4 border-l-2 border-border/50 ml-1 pb-2 pt-1">
                      {tutorialsLinks.map((tut, idx) => (
                        <a
                          key={idx}
                          href={localizeHref(tut.href)}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between text-[13px] font-medium text-muted-foreground hover:text-primary transition-colors"
                        >
                          <span><HighlightedTitle title={tut.title} word={tut.highlightWord} /></span>
                        </a>
                      ))}
                    </div>
</Collapse>
            </div>

            <div className="py-1 mb-2">
              <Link
                href={localizeHref('/price')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.pricing')}
              </Link>
              <Link
                href={localizeHref('/customers')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                Customers
              </Link>
              <Link
                href={localizeHref('/showcase')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.showcase', 'Showcase')}
              </Link>
            </div>

            {/* <div className="py-1 mb-2">
              <Link
                href={localizeHref('/marketplaces')}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-[#314865] hover:text-primary transition-colors block py-1.5"
              >
                {t('nav.marketplace', 'Marketplace')}
              </Link>
            </div> */}

            <div className="border-t border-border pt-3">
              <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-[#314865]">
                <Globe className="w-4 h-4" aria-hidden="true" />
                {t('nav.language', 'Language')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {availableLanguages
                  .filter((l) => !l.hidden)
                  .map((lang) => (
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
                      aria-label={`Change language to ${lang.name}`}
                      className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border text-[13px] transition-colors ${
                        language === lang.code
                          ? 'border-primary bg-muted font-bold text-foreground'
                          : 'border-border font-medium text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Image
                        src={`https://flagcdn.com/w20/${lang.code === 'en' ? 'us' : lang.code}.png`}
                        alt=""
                        width={18}
                        height={13}
                        unoptimized
                        className="w-[18px] h-[13px] rounded-sm shadow-[0_0_2px_rgba(0,0,0,0.2)] object-cover"
                      />
                      <span translate="no">{lang.name}</span>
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
