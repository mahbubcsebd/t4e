"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  NEWS_MIN_LOOP_SECONDS,
  NEWS_PIXELS_PER_SECOND,
  NEWS_TICKER_STORAGE_KEY,
} from "@/lib/newsTicker";
import { readyCampaignUrl } from "@/lib/readyCampaign";

const MIN_COPIES = 2;

// Splits "text with **bold** words" into plain and highlighted parts, so
// dictionary copy can mark brand names without raw HTML.
function renderText(text) {
  return String(text)
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <b key={i} className="font-bold text-[#FF7A1A]">
          {part}
        </b>
      ) : (
        part
      ),
    );
}

// Dismissal is remembered in localStorage; useSyncExternalStore keeps server
// and first client render identical (visible), then reads the stored flag.
let isDismissedThisSession = false;
const dismissListeners = new Set();
const subscribeDismissed = (listener) => {
  dismissListeners.add(listener);
  return () => dismissListeners.delete(listener);
};
const readDismissed = () => {
  if (isDismissedThisSession) return true;
  try {
    return Boolean(localStorage.getItem(NEWS_TICKER_STORAGE_KEY));
  } catch {
    return false;
  }
};
const writeDismissed = () => {
  isDismissedThisSession = true;
  try {
    localStorage.setItem(NEWS_TICKER_STORAGE_KEY, "1");
  } catch {
    // storage blocked: dismissal lasts until reload
  }
  dismissListeners.forEach((listener) => listener());
};

function localizeLink(href, language) {
  if (!href) return href;
  return language === "en" ? href : `/${language}${href}`;
}

// Campaign items ({ campaign: "lovable" }) link to the tracked readiness report.
function itemLink(item, language) {
  if (item.campaign) {
    return readyCampaignUrl(item.campaign, "home-banner", language);
  }
  return localizeLink(item.link, language);
}

// Plain <a> (full page load), as for all blog and tutorial links.
function NewsItem({ item, language, isHidden }) {
  const link = itemLink(item, language);
  const content = <span className="news-text">{renderText(item.text)}</span>;
  if (!link) {
    return (
      <span className="news-item" aria-hidden={isHidden || undefined}>
        {content}
      </span>
    );
  }
  return (
    <a
      href={link}
      className="news-item"
      aria-hidden={isHidden || undefined}
      tabIndex={isHidden ? -1 : undefined}
    >
      {content}
      <span className="news-arrow rtl:-scale-x-100" aria-hidden="true">
        →
      </span>
    </a>
  );
}

function NewsSet({ items, language, isHidden }) {
  return items.map((item, i) => (
    <span key={i} className="contents">
      <NewsItem item={item} language={language} isHidden={isHidden} />
      <span className="news-sep" aria-hidden="true" />
    </span>
  ));
}

// Slim full-width bar above the header; headlines scroll sideways.
export default function NewsTicker() {
  const { t, language } = useLanguage();
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const [copies, setCopies] = useState(MIN_COPIES);
  const isDismissed = useSyncExternalStore(
    subscribeDismissed,
    readDismissed,
    () => false,
  );
  const rawItems = t("newsTicker.items", []);
  const items = useMemo(
    () => (Array.isArray(rawItems) ? rawItems : []),
    [rawItems],
  );
  const hasItems = items.length > 0;

  // Repeat the headlines until one loop is wider than the bar (only a couple
  // of headlines would otherwise leave a gap), and size the loop for a calm
  // speed whatever the copy length.
  useEffect(() => {
    const root = rootRef.current;
    const rail = railRef.current;
    if (!root || !rail || isDismissed || !hasItems) return undefined;
    const fit = () => {
      const setWidth = rail.scrollWidth / copies;
      if (!setWidth) return;
      const viewportWidth = rail.parentElement.clientWidth;
      const needed = Math.max(
        MIN_COPIES,
        Math.ceil(viewportWidth / setWidth) + 1,
      );
      if (needed !== copies) {
        setCopies(needed);
        return;
      }
      const seconds = Math.max(
        setWidth / NEWS_PIXELS_PER_SECOND,
        NEWS_MIN_LOOP_SECONDS,
      );
      root.style.setProperty("--news-speed", `${seconds}s`);
      root.style.setProperty("--news-shift", `${-100 / copies}%`);
      root.dataset.ready = "true";
    };
    fit();
    document.fonts?.ready?.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [copies, isDismissed, hasItems, items, language]);

  if (!hasItems || isDismissed) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label={t("newsTicker.ariaLabel", "Latest from Think4Ever")}
      className="news-ticker"
    >
      <div className="news-label">
        <span className="news-dot" />
        <span className="max-sm:hidden">
          {t("newsTicker.label", "Latest")}
        </span>
      </div>
      <div className="news-viewport">
        <div ref={railRef} className="news-rail">
          {Array.from({ length: copies }, (_, copy) => (
            <NewsSet
              key={copy}
              items={items}
              language={language}
              isHidden={copy > 0}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        className="news-close"
        aria-label={t("newsTicker.dismiss", "Dismiss news")}
        onClick={writeDismissed}
      >
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
