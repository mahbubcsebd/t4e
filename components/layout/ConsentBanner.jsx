"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_LANG, NON_DEFAULT_LANGS, localePath } from "@/lib/i18n/config";
import {
  CONSENT_OPEN_EVENT,
  clearConsentedData,
  loadConsentedScripts,
  readConsent,
  saveConsent,
} from "@/lib/consent";

const LANG_IN_PATH = new RegExp(`^/(${NON_DEFAULT_LANGS.join("|")})(/|$)`);

function pathLang() {
  const match = location.pathname.match(LANG_IN_PATH);
  return match ? match[1] : DEFAULT_LANG;
}

// Asks before analytics and chat run. Neither loads until the visitor says yes.
export default function ConsentBanner({ texts }) {
  const [lang, setLang] = useState(null);

  useEffect(() => {
    const consent = readConsent();
    if (consent === "granted") loadConsentedScripts();
    const reopen = () => setLang(pathLang());
    // Deferred so the banner never renders during hydration.
    const timer = consent === null ? setTimeout(reopen, 0) : null;
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
    };
  }, []);

  if (!lang || !texts[lang]) return null;
  const { text, accept, decline, link } = texts[lang];

  const choose = (value) => {
    const hadGranted = readConsent() === "granted";
    saveConsent(value);
    setLang(null);
    if (value === "granted") {
      loadConsentedScripts();
      return;
    }
    if (hadGranted) {
      // PostHog rewrites its cookie when the page unloads, so stop it first.
      window.posthog?.set_config?.({ disable_persistence: true });
      clearConsentedData();
      location.reload();
    }
  };

  // Same floating card style as the language banner; shared site Button.
  return (
    <div
      role="region"
      aria-label={text}
      className="fixed inset-x-3 bottom-24 z-50 md:bottom-3 mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-start shadow-[0_12px_32px_rgba(11,27,58,0.18)] md:flex-row md:items-center md:gap-5 md:p-5"
    >
      <p className="flex-1 text-sm leading-snug text-slate-700">
        {text}{" "}
        <a
          href={localePath(lang, "/privacy-policy/")}
          className="font-semibold text-[#093cad] underline-offset-4 hover:underline"
        >
          {link}
        </a>
      </p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => choose("denied")} className="flex-1 md:flex-none">
          {decline}
        </Button>
        <Button onClick={() => choose("granted")} className="flex-1 md:flex-none">
          {accept}
        </Button>
      </div>
    </div>
  );
}
