"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  NEWS_MIN_LOOP_SECONDS,
  NEWS_PIXELS_PER_SECOND,
  NEWS_TICKER_STORAGE_KEY,
} from "@/lib/newsTicker";

// Splits "text with **bold** words" into plain and highlighted parts, so
// dictionary copy can mark brand names without raw HTML.
function renderText(text) {
  return String(text)
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <b key={i} className="font-bold text-[#e8541a]">
          {part}
        </b>
      ) : (
        part
      ),
    );
}

// Dismissal is remembered in localStorage; useSyncExternalStore keeps server
// and first client render identical (visible), then reads the stored flag.
const dismissedThisSession = new Set();
const dismissListeners = new Set();
const subscribeDismissed = (listener) => {
  dismissListeners.add(listener);
  return () => dismissListeners.delete(listener);
};
const storageKey = (variant) => `${NEWS_TICKER_STORAGE_KEY}-${variant}`;
const readDismissed = (variant) => {
  if (dismissedThisSession.has(variant)) return true;
  try {
    return Boolean(localStorage.getItem(storageKey(variant)));
  } catch {
    return false;
  }
};
const writeDismissed = (variant) => {
  dismissedThisSession.add(variant);
  try {
    localStorage.setItem(storageKey(variant), "1");
  } catch {
    // storage blocked: dismissal lasts until reload
  }
  dismissListeners.forEach((listener) => listener());
};

// Demo switch: /?news=row or /?news=stack overrides the default variant.
const VARIANTS = ["row", "stack"];
const subscribeUrl = (listener) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};
const readVariantParam = () => {
  const value = new URLSearchParams(window.location.search).get("news");
  return VARIANTS.includes(value) ? value : "";
};

function localizeLink(href, language) {
  if (!href) return href;
  return language === "en" ? href : `/${language}${href}`;
}

function NewsItem({ item, variant, isHidden }) {
  const content =
    variant === "stack" ? (
      <>
        <span className="news-chip">{item.tag}</span>
        <span className="news-text-clamp">{renderText(item.text)}</span>
      </>
    ) : (
      <span className="news-text">{renderText(item.text)}</span>
    );
  const props = {
    className: "news-item",
    ...(isHidden ? { "aria-hidden": "true" } : {}),
  };
  if (item.link) {
    return (
      <a href={item.link} tabIndex={isHidden ? -1 : undefined} {...props}>
        {content}
        <span className="news-arrow" aria-hidden="true">
          →
        </span>
      </a>
    );
  }
  return <span {...props}>{content}</span>;
}

function NewsSet({ items, variant, isHidden }) {
  return items.map((item, i) => (
    <span key={i} className="contents">
      <NewsItem item={item} variant={variant} isHidden={isHidden} />
      {variant === "row" && <span className="news-sep" aria-hidden="true" />}
    </span>
  ));
}

const PLACEMENT_VARIANT = { hero: "stack", header: "row" };

// "stack" lives in the home hero, "row" is a slim bar above the header.
export default function NewsTicker({ placement = "hero", className = "" }) {
  const { t, language } = useLanguage();
  const variantParam = useSyncExternalStore(
    subscribeUrl,
    readVariantParam,
    () => "",
  );
  // No ?news= param: both demos show at once. With it: only that variant.
  const variant = PLACEMENT_VARIANT[placement];
  const isActivePlacement = !variantParam || variantParam === variant;
  const railRef = useRef(null);
  const rootRef = useRef(null);
  const isDismissed = useSyncExternalStore(
    subscribeDismissed,
    () => readDismissed(variant),
    () => false,
  );
  const rawItems = t("newsTicker.items", []);
  const items = useMemo(
    () =>
      Array.isArray(rawItems)
        ? rawItems.map((item) => ({
            ...item,
            link: localizeLink(item.link, language),
          }))
        : [],
    [rawItems, language],
  );
  const hasItems = Array.isArray(items) && items.length > 0;

  // Loop length follows content size so speed stays calm at any copy length.
  useEffect(() => {
    const rail = railRef.current;
    const root = rootRef.current;
    if (!rail || !root || isDismissed) return undefined;
    const fit = () => {
      const half =
        (variant === "row" ? rail.scrollWidth : rail.scrollHeight) / 2;
      const seconds = Math.max(
        half / NEWS_PIXELS_PER_SECOND[variant],
        NEWS_MIN_LOOP_SECONDS,
      );
      root.style.setProperty("--news-speed", `${seconds}s`);
    };
    fit();
    document.fonts?.ready?.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [variant, isDismissed, hasItems, items]);

  if (!hasItems || isDismissed || !isActivePlacement) {
    return null;
  }

  const label = (
    <div className="news-label">
      <span className="news-dot" />
      <span className={variant === "row" ? "max-[480px]:hidden" : ""}>
        {t("newsTicker.label", "Latest")}
      </span>
    </div>
  );
  const closeButton = (
    <button
      type="button"
      className="news-close"
      aria-label={t("newsTicker.dismiss", "Dismiss news")}
      onClick={() => writeDismissed(variant)}
    >
      <X className="h-3 w-3" aria-hidden="true" />
    </button>
  );

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label={t("newsTicker.ariaLabel", "Latest from Think4Ever")}
      className={`news-ticker news-ticker--${variant} ${className}`}
    >
      {variant === "stack" ? (
        <div className="news-head">
          {label}
          {closeButton}
        </div>
      ) : (
        label
      )}
      <div className="news-viewport">
        <div ref={railRef} className="news-rail">
          <NewsSet items={items} variant={variant} isHidden={false} />
          <NewsSet items={items} variant={variant} isHidden />
        </div>
      </div>
      {variant === "row" && closeButton}
    </div>
  );
}
