'use client';

import SectionCard from '@/components/layout/SectionCard';
import SectionHeading from '@/components/layout/SectionHeading';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { useAuthModal } from '@/context/AuthModalContext';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, Paperclip } from 'lucide-react';
import Image from 'next/image';
import Link from '@/components/ui/AppLink';
import { useRef, useState } from 'react';
import { focusHeroIdea } from '@/lib/heroFocus';

const IMAGE_DIR = '/images/roles';
const PANEL_IMAGE = `${IMAGE_DIR}/roles-panel.jpg`;
const GUIDE_PATH = '/tutorials/design-artifacts-guide/';
const GUIDE_PERSONAS_PATH = `${GUIDE_PATH}#personas`;

// Same order as the `discoverRole.roles` array in the dictionaries.
// Hero start path per role, in role order (PM, Dev, Architect, Business,
// Consulting, QA), as in the approved reference.
const ROLE_START_MODES = ['design', 'analyze', 'analyze', 'design', 'analyze', 'harden'];
// Wait for the dialog's close animation before focusing the hero box.
const DIALOG_CLOSE_MS = 250;

const ROLE_IMAGES = [
  `${IMAGE_DIR}/role-product-managers.jpg`,
  `${IMAGE_DIR}/role-developers.jpg`,
  `${IMAGE_DIR}/role-architects.jpg`,
  `${IMAGE_DIR}/role-business-leaders.jpg`,
  `${IMAGE_DIR}/role-consulting-partners.jpg`,
  `${IMAGE_DIR}/role-qa-security.jpg`,
];

// Alternating tilt gives the "pinned file" look without feeling random.
const TILTS = [
  'rotate-3',
  '-rotate-2',
  'rotate-2',
  '-rotate-3',
  'rotate-2',
  '-rotate-2',
];

const formatNumber = (index) => String(index + 1).padStart(2, '0');

function CoverTile({ t, guideHref }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#093cad] text-white flex flex-col min-h-[380px] md:col-span-2 lg:col-span-1 lg:row-span-2 max-md:hidden">
      <div className="relative z-10 p-6 sm:p-8">
        <p className="flex items-baseline gap-2 leading-none">
          <span className="text-7xl sm:text-8xl font-extrabold text-primary tracking-tight">
            {t('discoverRole.coverCount', '6')}
          </span>
          <span className="text-2xl sm:text-3xl font-extrabold text-primary">
            {t('discoverRole.coverWord', 'roles')}
          </span>
        </p>
        <h3 className="mt-4 text-xl sm:text-2xl font-semibold leading-snug max-w-xs">
          {t(
            'discoverRole.coverText',
            "that need Think4Ever but don't know it yet.",
          )}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#d6e3ff] leading-relaxed max-w-xs">
          {t('discoverRole.coverBody')}
        </p>

        <div className="mt-5 grid gap-2.5">
          <a
            href="#role-cards"
            className="inline-flex w-max max-w-full items-center gap-1.5 text-sm font-bold italic text-white hover:underline underline-offset-4"
          >
            {t('discoverRole.coverCta', 'Find yours')}
            <ArrowRight
              className="w-4 h-4 rotate-90 lg:rotate-0 rtl:lg:rotate-180"
              aria-hidden="true"
            />
          </a>
          <a
            href={guideHref}
            className="inline-flex w-max max-w-full items-center gap-1.5 text-sm font-medium text-[#d6e3ff] hover:text-white hover:underline underline-offset-4"
          >
            {t('discoverRole.guideLink')}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="relative mt-auto h-48 sm:h-56 lg:h-64 hidden lg:block">
        <Image
          src={PANEL_IMAGE}
          alt={t('discoverRole.panelAlt')}
          fill
          sizes="(min-width: 1024px) 25vw, 100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#093cad] via-[#093cad]/30 to-transparent" />
      </div>
    </div>
  );
}

function RoleCard({ role, index, roleLabel, useLabel, moreLabel, onOpen }) {
  return (
    <div className="group relative pt-4">
      {/* Folder tab */}
      <span
        className="absolute top-0 start-5 h-5 w-20 rounded-t-lg bg-[#f4ead7] border border-b-0 border-[#e6d6b8]"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-haspopup="dialog"
        className="relative h-full w-full text-start cursor-pointer rounded-xl rounded-ss-none bg-[#fbf6ec] border border-[#e6d6b8] p-5 sm:p-6 flex flex-col transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-[#093cad]/10 group-hover:border-primary/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="flex items-start justify-between gap-4 mb-5">
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c]">
              {roleLabel}
            </span>
            <span className="block text-5xl font-extrabold text-primary leading-none mt-1 tracking-tight">
              {formatNumber(index)}
            </span>
          </span>

          <span
            className={`relative shrink-0 transition-transform duration-500 group-hover:rotate-0 ${TILTS[index % TILTS.length]}`}
          >
            <Paperclip
              className="absolute -top-3 end-3 z-10 w-5 h-5 text-slate-400 -rotate-12"
              aria-hidden="true"
            />
            <span className="relative block w-20 h-24 sm:w-24 sm:h-28 rounded-md overflow-hidden bg-white p-1 shadow-md ring-1 ring-black/5">
              <span className="relative block w-full h-full rounded-sm overflow-hidden">
                <Image
                  src={ROLE_IMAGES[index]}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover object-top"
                />
              </span>
            </span>
          </span>
        </span>

        <span className="block text-lg sm:text-xl font-extrabold text-foreground tracking-tight">
          {role.name}
        </span>
        <span className="block mt-0.5 text-xs text-[#8a7a5c]">{role.who}</span>

        <span className="block mt-3 pt-3 border-t border-dashed border-[#d9c7a3]">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c] mb-1">
            {useLabel}
          </span>
          <span className="block text-sm text-[#24407e] leading-relaxed">
            {role.desc}
          </span>
        </span>

        <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#093cad]">
          {moreLabel}
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </button>
    </div>
  );
}

// Phones: compact swipe card; the next card peeks in from the right.
function RoleSwipeCard({ role, index, moreLabel, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-haspopup="dialog"
      className="group relative flex min-h-[168px] w-[78%] shrink-0 snap-start scroll-ml-4 cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e6d6b8] bg-[#fbf6ec] p-4 text-start shadow-sm shadow-[#093cad]/5 transition-transform duration-200 active:scale-[0.98] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {/* Oversized number as a quiet backdrop gives each card a clear identity */}
      <span
        className="pointer-events-none absolute -end-1 -top-3 select-none text-[84px] font-extrabold leading-none tracking-tighter text-primary/10 before:content-[attr(data-n)]"
        data-n={formatNumber(index)}
        aria-hidden="true"
      />
      <span className="relative text-xl font-extrabold leading-tight tracking-tight text-foreground">
        {role.name}
      </span>
      <span className="relative mt-2 line-clamp-3 text-[15px] leading-snug text-[#24407e]">
        {role.desc}
      </span>
      <span className="relative mt-auto flex items-center gap-1 pt-3 text-sm font-bold text-primary">
        {moreLabel}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-active:translate-x-0.5 rtl:rotate-180 rtl:group-active:-translate-x-0.5" aria-hidden="true" />
      </span>
    </button>
  );
}

// Phones: swipe row with a fade on the trailing edge and tappable progress dots.
function RoleSwipeRow({ roleList, moreLabel, onOpen }) {
  const rowRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const cardStep = () => {
    const row = rowRef.current;
    const card = row?.firstElementChild?.firstElementChild;
    return card ? card.offsetWidth + 12 : 1;
  };

  const handleScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    setCurrent(atEnd ? roleList.length - 1 : Math.round(row.scrollLeft / cardStep()));
  };

  const goTo = (index) => {
    rowRef.current?.scrollTo({ left: index * cardStep(), behavior: 'smooth' });
  };

  return (
    <div className="md:hidden">
      <div className="relative">
        <div
          ref={rowRef}
          id="role-cards-mobile"
          role="list"
          onScroll={handleScroll}
          className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-3 hide-scrollbar"
        >
          {roleList.map((role, index) => (
            <div key={role.name} role="listitem" className="contents">
              <RoleSwipeCard role={role} index={index} moreLabel={moreLabel} onOpen={onOpen} />
            </div>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 -end-4 w-8 bg-gradient-to-l rtl:bg-gradient-to-r from-background to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="mt-1 flex items-center justify-center gap-1" aria-hidden="true">
        {roleList.map((role, index) => (
          <button
            key={role.name}
            type="button"
            tabIndex={-1}
            onClick={() => goTo(index)}
            className="flex h-6 w-5 items-center justify-center"
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === current ? 'w-5 bg-primary' : 'w-1.5 bg-[#d9c9a8]'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function RoleDialog({ role, index, t, guideHref, onStart, onOpenChange }) {
  if (!role) return null;

  return (
    <DialogContent
      showCloseButton={false}
      aria-describedby={undefined}
      className="p-0 gap-0 sm:max-w-[880px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-2xl bg-white"
    >
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <div className="grid content-start gap-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c]">
                {t('discoverRole.roleLabel', 'Role')}{' '}
                <b className="text-primary">{formatNumber(index)}</b>
              </span>
              <DialogTitle className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {role.name}
              </DialogTitle>
              <p className="mt-1 text-sm text-muted-foreground">{role.who}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={t('discoverRole.close', 'Close')}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-border"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M3 3l10 10M13 3L3 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <blockquote className="border-s-[3px] border-primary py-1 ps-3.5 text-base sm:text-lg font-medium text-foreground">
            {role.question}
          </blockquote>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c]">
              {t('discoverRole.openFirstLabel')}
            </span>
            <ul className="mt-2 flex flex-wrap gap-2">
              {role.openFirst.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[#e6d6b8] bg-white px-3 py-1 text-xs sm:text-sm font-semibold text-[#24407e]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c]">
              {t('discoverRole.routineLabel')}
            </span>
            <ol className="mt-2 grid list-decimal gap-2 ps-5 text-sm sm:text-[15px] leading-relaxed text-muted-foreground marker:font-bold marker:text-primary">
              {role.routine.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="grid content-start gap-5 border-t border-[#e6d6b8] bg-[#fbf6ec] p-6 sm:p-8 md:border-s md:border-t-0">
          <figure>
            <Image
              src={ROLE_IMAGES[index]}
              alt={role.caption}
              width={480}
              height={314}
              className="block h-auto max-h-[300px] w-full rounded-lg border border-[#e6d6b8] bg-white object-cover object-top"
            />
            <figcaption className="mt-1.5 text-xs text-muted-foreground">
              {role.caption}
            </figcaption>
          </figure>

          <div className="grid gap-1.5 border-t border-dashed border-[#d9c7a3] pt-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a7a5c]">
              {t('discoverRole.outcomeLabel')}
            </span>
            <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground">
              {role.outcome}
            </p>
          </div>

          <p className="font-bold text-[#093cad]">{role.desc}</p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#093cad] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0b4bd6]"
            >
              {t('discoverRole.startFree')}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
            <a
              href={guideHref}
              onClick={() => onOpenChange(false)}
              className="inline-flex items-center rounded-full border border-[#c9d6f2] bg-white px-5 py-2.5 text-sm font-bold text-[#093cad] transition-colors hover:border-[#093cad]"
            >
              {t('discoverRole.fullPlaybook')}
            </a>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

export default function DiscoverRoleSection() {
  const { t, language } = useLanguage();
  const { openAuthModal } = useAuthModal();
  const [activeIndex, setActiveIndex] = useState(null);

  const roles = t('discoverRole.roles');
  const roleList = Array.isArray(roles)
    ? roles.slice(0, ROLE_IMAGES.length)
    : [];
  const localize = (path) => (language === 'en' ? path : `/${language}${path}`);
  const guideHref = localize(GUIDE_PATH);
  const personasHref = localize(GUIDE_PERSONAS_PATH);

  const handleOpenChange = (isOpen) => {
    if (!isOpen) setActiveIndex(null);
  };

  // Closes the pop-up, picks the role's start path and goes to the hero box.
  const handleStart = () => {
    const modeKey = ROLE_START_MODES[activeIndex];
    setActiveIndex(null);
    // Let the dialog close (and return focus) before moving focus to the box.
    setTimeout(() => {
      if (!focusHeroIdea(modeKey)) openAuthModal('signup');
    }, DIALOG_CLOSE_MS);
  };

  return (
    <section className="pb-[clamp(56px,7vw,96px)]" id="roles">
      <SectionCard>
        <div className="bg-card rounded-xl p-5 sm:p-8 md:p-10 border border-border/50 relative z-10">
          <SectionHeading
            eyebrow={t('discoverRole.eyebrow', "Who it's for")}
            title={t('discoverRole.title', 'Discover your')}
            highlightText={t('discoverRole.highlight', 'Role')}
            subtitle={t('discoverRole.sub')}
          />

          <div
            id="role-cards"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 scroll-mt-24 max-md:hidden"
          >
            <CoverTile t={t} guideHref={guideHref} />
            {roleList.map((role, index) => (
              <RoleCard
                key={role.name}
                role={role}
                index={index}
                roleLabel={t('discoverRole.roleLabel', 'Role')}
                useLabel={t('discoverRole.useLabel', 'How they use Think4Ever')}
                moreLabel={t('discoverRole.moreLabel')}
                onOpen={setActiveIndex}
              />
            ))}
          </div>

          <RoleSwipeRow
            roleList={roleList}
            moreLabel={t('discoverRole.moreLabel')}
            onOpen={setActiveIndex}
          />
        </div>
      </SectionCard>

      <Dialog open={activeIndex !== null} onOpenChange={handleOpenChange}>
        <RoleDialog
          role={activeIndex === null ? null : roleList[activeIndex]}
          index={activeIndex ?? 0}
          t={t}
          guideHref={personasHref}
          onStart={handleStart}
          onOpenChange={handleOpenChange}
        />
      </Dialog>
    </section>
  );
}
