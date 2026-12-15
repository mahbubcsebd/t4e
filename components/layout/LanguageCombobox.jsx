'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import Image from 'next/image';
import { useId, useMemo, useRef, useState } from 'react';

// Accent-insensitive, case-insensitive match on native name, English name and code.
const normalize = (value) =>
  String(value).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const matchesQuery = (locale, query) => {
  if (!query) return true;
  const q = normalize(query.trim());
  return [locale.name, locale.englishName, locale.code].some((field) =>
    normalize(field).includes(q),
  );
};

// Searchable language picker (shadcn combobox pattern: Popover + filtered listbox).
// Options are real links so every language URL stays crawlable.
export default function LanguageCombobox({
  languages,
  currentCode,
  getHref,
  onSelect,
  triggerLabel,
  searchLabel,
  emptyLabel,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const listId = useId();

  const results = useMemo(
    () => languages.filter((locale) => matchesQuery(locale, query)),
    [languages, query],
  );
  const current = languages.find((l) => l.code === currentCode) || languages[0];

  const handleOpenChange = (nextOpen) => {
    setOpen(nextOpen);
    if (nextOpen) {
      setQuery('');
      setActiveIndex(Math.max(0, languages.findIndex((l) => l.code === currentCode)));
    }
  };

  const choose = (locale) => {
    setOpen(false);
    onSelect(locale.code);
  };

  const moveActive = (delta) => {
    if (!results.length) return;
    const next = (activeIndex + delta + results.length) % results.length;
    setActiveIndex(next);
    listRef.current
      ?.querySelector(`[data-index="${next}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveActive(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(-1);
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      choose(results[activeIndex]);
    }
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={triggerLabel}
          className="flex items-center gap-1 py-2 px-1 text-[13px] font-medium text-white/90 transition-colors hover:text-white xl:text-[14px] 2xl:text-[15px]"
        >
          <Globe className="h-4 w-4 text-white/90" />
          <span className="font-semibold uppercase text-white" translate="no">
            {current.code}
          </span>
          <ChevronDown
            className={cn('h-3.5 w-3.5 text-white/90 transition-transform duration-200', open && 'rotate-180')}
          />
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" sideOffset={6} className="w-72 overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border px-3.5 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={searchLabel}
            aria-label={searchLabel}
            className="w-full bg-transparent text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
          />
        </div>

        <ul ref={listRef} id={listId} role="listbox" className="max-h-[min(24rem,60vh)] overflow-y-auto p-1.5">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</li>
          )}
          {results.map((locale, index) => {
            const isCurrent = locale.code === currentCode;
            const isActive = index === activeIndex;
            return (
              <li key={locale.code} role="option" aria-selected={isCurrent}>
                <a
                  href={getHref(locale.code)}
                  data-index={index}
                  onClick={(e) => {
                    e.preventDefault();
                    choose(locale);
                  }}
                  onMouseMove={() => setActiveIndex(index)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors',
                    isActive ? 'bg-muted' : 'bg-transparent',
                  )}
                >
                  <span
                    translate="no"
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold uppercase',
                      isCurrent ? 'bg-primary/10 ring-2 ring-primary' : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {locale.flag ? (
                      <Image
                        src={`https://flagcdn.com/w40/${locale.flag}.png`}
                        alt=""
                        width={24}
                        height={17}
                        unoptimized
                        className="h-[17px] w-6 rounded-[3px] object-cover shadow-[0_0_2px_rgba(0,0,0,0.3)]"
                      />
                    ) : (
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span translate="no" lang={locale.htmlLang} className="truncate text-[14px] font-semibold text-foreground">
                      {locale.name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">{locale.englishName}</span>
                  </span>
                  <span
                    translate="no"
                    className={cn(
                      'w-9 shrink-0 rounded-md border py-0.5 text-center text-[10px] font-bold uppercase tracking-wider',
                      isCurrent ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border text-muted-foreground',
                    )}
                  >
                    {locale.code}
                  </span>
                  <span className="flex w-4 shrink-0 justify-center">
                    {isCurrent && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
