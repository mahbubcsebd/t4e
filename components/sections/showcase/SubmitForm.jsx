"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { localePath } from "@/lib/i18n/config";
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_MAX_FILE_BYTES,
  SHOWCASE_MAX_SCREENSHOTS,
  SHOWCASE_SUBMIT_URL,
} from "@/lib/showcase/config";

const INPUT =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 text-base font-normal text-foreground outline-none focus:border-[#093cad]";
const LABEL = "flex flex-col gap-1.5 text-sm font-bold text-foreground";
const HINT = "text-[13px] font-normal text-muted-foreground";
const ALLOWED_TYPES = ["image/png", "image/jpeg"];

function Field({ label, hint, children }) {
  return (
    <label className={LABEL}>
      {label}
      {hint && <span className={HINT}>{hint}</span>}
      {children}
    </label>
  );
}

function Fieldset({ legend, children }) {
  return (
    <fieldset className="flex flex-col gap-4 border-0 border-t border-border mt-6 pt-6 p-0 min-w-0">
      <legend className="text-xs font-bold uppercase tracking-wider text-[#FF7A1A] pb-2">
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}

function CheckField({ name, bad, children, required }) {
  return (
    <label className="flex items-start gap-2.5 text-sm font-medium text-foreground">
      <input
        type="checkbox"
        name={name}
        required={required}
        className={`mt-0.5 w-[18px] h-[18px] shrink-0 cursor-pointer appearance-none rounded-[5px] border-2 bg-white bg-center bg-no-repeat transition-colors checked:border-[#093cad] checked:bg-[#093cad] checked:bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%20fill='none'%20stroke='white'%20stroke-width='2.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='M3.5%208.5l3%203%206-7'/%3E%3C/svg%3E")] ${
          bad ? "border-red-500 bg-red-50" : "border-[#8aa0c0]"
        }`}
      />
      <span>{children}</span>
    </label>
  );
}

// Names of required fields that are empty, plus a screenshot problem if any.
function findInvalid(form) {
  const invalid = new Set();
  form.querySelectorAll("[required]").forEach((el) => {
    const ok =
      el.type === "checkbox"
        ? el.checked
        : el.type === "file"
          ? el.files.length > 0
          : el.value.trim() !== "" && el.checkValidity();
    if (!ok) invalid.add(el.name);
  });
  const files = Array.from(form.elements.screenshots.files);
  const filesOk =
    files.length <= SHOWCASE_MAX_SCREENSHOTS &&
    files.every(
      (file) =>
        ALLOWED_TYPES.includes(file.type) && file.size <= SHOWCASE_MAX_FILE_BYTES,
    );
  if (!filesOk) invalid.add("screenshots");
  return invalid;
}

export default function SubmitForm({ ui }) {
  const { language } = useLanguage();
  const t = ui.form;
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [invalid, setInvalid] = useState(new Set());
  const [error, setError] = useState("");

  const fieldClass = (name) =>
    `${INPUT} ${invalid.has(name) ? "border-red-600" : "border-border"}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = formRef.current;
    const problems = findInvalid(form);
    setInvalid(problems);
    if (problems.size > 0) {
      setError(problems.has("screenshots") ? t.errorShots : t.errorFields);
      form.querySelector(`[name="${[...problems][0]}"]`)?.focus();
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const data = new FormData(form);
      data.set("lang", language);
      const res = await fetch(SHOWCASE_SUBMIT_URL, { method: "POST", body: data });
      if (!res.ok) throw new Error(`Showcase submit failed: ${res.status}`);
      setStatus("done");
    } catch (err) {
      console.error(err);
      setError(t.errorSend);
      setStatus("idle");
    }
  };

  if (status === "done") {
    return (
      <div
        role="status"
        className="mt-9 max-w-3xl rounded-2xl border border-border bg-[#F8FAFD] p-8 text-center"
      >
        <span className="grid place-items-center w-14 h-14 rounded-full bg-[#DDF5E9] text-[#137A4B] mx-auto mb-3">
          <Check className="w-7 h-7" aria-hidden="true" />
        </span>
        <h3 className="text-2xl font-extrabold text-foreground">{t.doneTitle}</h3>
        <p className="text-foreground/75 mt-2 max-w-lg mx-auto">{t.doneText}</p>
      </div>
    );
  }

  return (
    <form
      id="submit-form"
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="mt-9 max-w-3xl scroll-mt-24 rounded-2xl border border-border bg-[#F8FAFD] p-5 sm:p-8"
    >
      <h3 className="text-2xl font-extrabold text-foreground">{t.title}</h3>
      <p className="text-foreground/75 mt-1">{t.lede}</p>

      {/* Honeypot: people never see or fill this field. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <Fieldset legend={t.aboutApp}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.appName}>
            <input name="app_name" required maxLength={60} className={fieldClass("app_name")} />
          </Field>
          <Field label={t.appUrl}>
            <input name="app_url" type="url" required placeholder="https://" className={fieldClass("app_url")} />
          </Field>
        </div>
        <Field label={t.pitch} hint={t.pitchHint}>
          <input name="pitch" required maxLength={120} className={fieldClass("pitch")} />
        </Field>
        <Field label={t.description}>
          <textarea name="description" required rows={4} maxLength={1200} className={fieldClass("description")} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.category}>
            <select name="category" required defaultValue="" className={fieldClass("category")}>
              <option value="">{t.choose}</option>
              {SHOWCASE_CATEGORIES.map((id) => (
                <option key={id} value={id}>{ui.categories[id]}</option>
              ))}
              <option value="other">{ui.categories.other}</option>
            </select>
          </Field>
          <Field label={t.event}>
            <select name="event" className={fieldClass("event")}>
              {t.eventOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.language}>
            <input name="language" placeholder={t.languagePlaceholder} className={fieldClass("language")} />
          </Field>
          <Field label={t.stage}>
            <select name="stage" required defaultValue="" className={fieldClass("stage")}>
              <option value="">{t.choose}</option>
              {t.stageOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label={t.howBuilt} hint={t.howBuiltHint}>
          <textarea name="how_built" rows={3} maxLength={1000} className={fieldClass("how_built")} />
        </Field>
        <Field label={t.screenshots} hint={t.screenshotsHint}>
          <input
            name="screenshots"
            type="file"
            accept="image/png,image/jpeg"
            multiple
            required
            className={`${fieldClass("screenshots")} !py-2`}
          />
        </Field>
        <CheckField name="sensitive">
          {t.sensitive} <span className={HINT}>{t.sensitiveHint}</span>
        </CheckField>
      </Fieldset>

      <Fieldset legend={t.aboutYou}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.name}>
            <input name="contact_name" required autoComplete="name" className={fieldClass("contact_name")} />
          </Field>
          <Field label={t.email} hint={t.emailHint}>
            <input name="contact_email" type="email" required autoComplete="email" className={fieldClass("contact_email")} />
          </Field>
        </div>
        <Field label={t.maker}>
          <input name="maker" required placeholder={t.makerPlaceholder} className={fieldClass("maker")} />
        </Field>
        <Field label={t.quote}>
          <textarea name="quote" rows={2} maxLength={280} className={fieldClass("quote")} />
        </Field>
      </Fieldset>

      <Fieldset legend={t.permission}>
        <CheckField name="consent_rights" required bad={invalid.has("consent_rights")}>
          {t.consentRights}
        </CheckField>
        <CheckField name="consent_data" required bad={invalid.has("consent_data")}>
          {t.consentData}
        </CheckField>
        <p className={HINT}>
          {t.permissionNote}{" "}
          <a
            href={localePath(language, "/privacy-policy/")}
            className="text-[#FF7A1A] font-semibold hover:underline"
          >
            {t.privacy}
          </a>
        </p>
      </Fieldset>

      <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
        <p role="alert" className="me-auto text-sm font-semibold text-red-600">
          {error}
        </p>
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </Button>
      </div>
    </form>
  );
}
