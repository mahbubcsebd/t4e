"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/ui/AppLink";
import { useLanguage } from "@/context/LanguageContext";
import { useAuthModal } from "@/context/AuthModalContext";
import { callPortalApi } from "@/lib/portalApi";
import ModeChips from "@/components/sections/home/portal/ModeChips";
import CampaignPills from "@/components/sections/home/portal/CampaignPills";
import { HERO_IDEA_ID, HERO_SECTION_ID, SELECT_MODE_EVENT } from "@/lib/heroFocus";
import { spaceBefore } from "@/lib/i18n/spaceBefore";
import { GitFork, Code2, ShieldCheck, Zap, ArrowRight, Loader2 } from "lucide-react";

// 4 start paths. Chip/button/placeholder copy: homeHero.modes.*;
// sign-up copy handed to the auth modal: portalStart.modes.*
const MODE_ICONS = {
  design: GitFork,
  analyze: Code2,
  harden: ShieldCheck,
  prototype: Zap,
};
const MODE_KEYS = Object.keys(MODE_ICONS);
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const PROMPT_MAX_LENGTH = 4000;

const localizeHref = (language, path) => (language === "en" ? path : `/${language}${path}`);

function readPageParams() {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const params = {};
  UTM_KEYS.forEach((k) => {
    if (q.get(k)) params[k] = q.get(k);
  });
  if (q.get("ref")) params.ref_key = q.get("ref");
  if (q.get("inv")) params.invite_token = q.get("inv");
  return params;
}

function buildModes(t) {
  return MODE_KEYS.map((key) => ({
    key,
    icon: MODE_ICONS[key],
    chip: t(`homeHero.modes.${key}.chip`),
    chipShort: t(`homeHero.modes.${key}.chipShort`),
    button: t(`homeHero.modes.${key}.button`),
    placeholder: t(`homeHero.modes.${key}.placeholder`),
    title: t(`portalStart.modes.${key}.title`),
    prompt_label: t(`portalStart.modes.${key}.promptLabel`),
    preparing_message: t(`portalStart.modes.${key}.preparing`),
  }));
}

export default function PortalStartSection() {
  const { language, t } = useLanguage();
  const { openAuthModal } = useAuthModal();
  // Once per language, not on every keystroke in the idea box.
  const modes = useMemo(() => buildModes(t), [t]);

  const [selectedModeKey, setSelectedModeKey] = useState("design");
  const [projectPrompt, setProjectPrompt] = useState("");
  const [intentToken, setIntentToken] = useState(null);
  const [preparingMsg, setPreparingMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [promptError, setPromptError] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [pageParams] = useState(readPageParams);

  const currentMode = modes.find((m) => m.key === selectedModeKey) || modes[0];

  // Role cards and other "Start free" buttons can pick a path (lib/heroFocus.js).
  useEffect(() => {
    const handleSelect = (e) => {
      if (MODE_KEYS.includes(e.detail)) setSelectedModeKey(e.detail);
    };
    window.addEventListener(SELECT_MODE_EVENT, handleSelect);
    return () => window.removeEventListener(SELECT_MODE_EVENT, handleSelect);
  }, []);

  const handleSelectMode = (key) => {
    setSelectedModeKey(key);
    setPromptError("");
  };

  // Saves the chosen path + idea as a signup intent; returns what the auth modal needs.
  const prepareIntent = async (text) => {
    const fallback = { token: intentToken, prepMsg: preparingMsg || currentMode.preparing_message };
    const isGitUrl = /^(https?:\/\/|github\.com\/)/.test(text);
    const res = await callPortalApi(
      "POST",
      "/auth/signup-intent",
      {
        build_mode: currentMode.key,
        prompt: text,
        project_prompt: text,
        ...(isGitUrl ? { import_source: "github", import_url: text } : {}),
        ...pageParams,
      },
      language,
    );
    if (!res.ok || !res.data) return fallback;
    const token = res.data.intent_token || intentToken;
    const prepMsg = res.data.preparing_message || currentMode.preparing_message;
    setIntentToken(token);
    setPreparingMsg(prepMsg);
    return { token, prepMsg };
  };

  const handleSignIn = () => {
    if (isLoading) return;
    openAuthModal({
      tab: "signin",
      mode: currentMode,
      prompt: projectPrompt.trim(),
      intentToken,
      preparingMsg,
    });
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (isLoading) return;
    const text = projectPrompt.trim();
    if (!text) {
      setPromptError(t("homeHero.required"));
      setIsShaking(true);
      document.getElementById(HERO_IDEA_ID)?.focus();
      return;
    }
    setPromptError("");
    setIsLoading(true);
    const { token, prepMsg } = await prepareIntent(text);
    setIsLoading(false);
    openAuthModal({
      tab: "signup",
      mode: currentMode,
      prompt: text,
      intentToken: token,
      preparingMsg: prepMsg,
    });
  };

  return (
    <section
      id={HERO_SECTION_ID}
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip bg-[#FAFBFD] px-4 pb-14 pt-8 text-center sm:px-7 sm:pt-10 md:pb-20 md:pt-[clamp(40px,4.5vw,64px)]"
    >
      {/* Live soft blue (left) and orange (right) glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-[10%] -top-[20%] -z-10 h-[620px] bg-[radial-gradient(45%_55%_at_22%_30%,#D6E4FF_0%,rgba(214,228,255,0)_70%),radial-gradient(40%_50%_at_85%_35%,#FFE7D4_0%,rgba(255,231,212,0)_70%)]"
      />

      <h1
        id="hero-title"
        className="mx-auto max-w-[13em] text-balance text-[34px] font-bold leading-[1.08] tracking-[-0.025em] text-[#0B1B3A] sm:text-[clamp(38px,5vw,60px)]"
      >
        {t("homeHero.titleA")}{" "}
        <em className="not-italic text-[#FF7A1A]">{t("homeHero.titleB")}</em>
        {spaceBefore(t("homeHero.titleC"))}
        {t("homeHero.titleC")}
      </h1>
      {/* Defines "living blueprint" for search (SEO task H10) */}
      <p className="sr-only">{t("hero.intro")}</p>
      <p className="mx-auto mt-4 max-w-[36em] text-balance text-[17px] leading-relaxed text-slate-600 sm:mt-5 sm:text-[clamp(18px,1.6vw,20px)]">
        {t("brand.whatIs")} {t("homeHero.lede")}
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        onAnimationEnd={() => setIsShaking(false)}
        className={[
          "mx-auto mt-6 max-w-[760px] rounded-[20px] border bg-white p-2.5 text-start shadow-[0_24px_60px_rgba(11,27,58,.10),0_2px_6px_rgba(11,27,58,.05)] transition-[border-color,box-shadow] duration-200 sm:mt-10 sm:rounded-3xl",
          "focus-within:border-[#B9C9EE] focus-within:shadow-[0_24px_60px_rgba(11,75,214,.14),0_0_0_4px_rgba(11,75,214,.08)]",
          promptError ? "border-rose-400" : "border-[#E3E8F2]",
          isShaking ? "hero-motion animate-[hero-shake_.35s]" : "",
        ].join(" ")}
      >
        <label className="sr-only" htmlFor={HERO_IDEA_ID}>
          {t("homeHero.ideaLabel")}
        </label>
        <textarea
          id={HERO_IDEA_ID}
          value={projectPrompt}
          maxLength={PROMPT_MAX_LENGTH}
          onChange={(e) => {
            setProjectPrompt(e.target.value);
            setPromptError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) handleSubmit(e);
          }}
          rows={3}
          aria-invalid={Boolean(promptError)}
          aria-describedby={promptError ? "hero-idea-error" : undefined}
          placeholder={currentMode.placeholder}
          className="block min-h-[84px] w-full resize-none bg-transparent px-3 pb-1 pt-3 text-base text-[#0B1B3A] outline-none placeholder:text-slate-400 sm:min-h-24 sm:px-4 sm:pt-3.5 sm:text-[17px]"
        />
        {promptError && (
          <p id="hero-idea-error" role="alert" className="px-3 pb-2 text-[13px] font-semibold text-[#B84E00] sm:px-4">
            {promptError}
          </p>
        )}
        <div className="flex flex-col gap-3 px-0 pb-0 pt-1.5 sm:flex-row sm:items-center sm:justify-between sm:px-1.5 sm:pb-1 sm:ps-2">
          <ModeChips
            modes={modes}
            selectedKey={selectedModeKey}
            onSelect={handleSelectMode}
            label={t("homeHero.chipsLabel")}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#093CAD] px-5 text-[15px] font-bold text-white shadow-[0_4px_12px_rgba(9,60,173,.2)] transition-colors hover:bg-[#0B4BD6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] disabled:opacity-70 sm:h-11"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {currentMode.button}
            {!isLoading && <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2.6} aria-hidden="true" />}
          </button>
        </div>
      </form>

      <p className="mt-[18px] flex flex-wrap items-center justify-center gap-x-[18px] gap-y-1.5 text-sm text-slate-600">
        <span>{t("homeHero.freePlan")}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{t("homeHero.noCard")}</span>
        <span aria-hidden="true" className="max-sm:hidden">
          &middot;
        </span>
        <span>
          {t("homeHero.haveAccount")}{" "}
          <button
            type="button"
            onClick={handleSignIn}
            className="cursor-pointer font-bold text-[#0B1B3A] hover:underline focus-visible:underline"
          >
            {t("homeHero.signIn")}
          </button>
        </span>
      </p>

      <CampaignPills t={t} language={language} />

      {/* Legal line appears once the visitor has typed */}
      {projectPrompt.trim() && (
        <p className="mt-3 text-xs leading-snug text-slate-500">
          {t("portalStart.finePre")}{" "}
          <Link href={localizeHref(language, "/terms-and-conditions/")} className="underline">
            {t("portalStart.terms")}
          </Link>{" "}
          {t("portalStart.finePost")}{" "}
          <Link href={localizeHref(language, "/privacy-policy/")} className="underline">
            {t("portalStart.privacy")}
          </Link>
          .
        </p>
      )}
    </section>
  );
}
