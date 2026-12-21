import { getServerT } from "@/lib/i18n/serverT";
import { localePath } from "@/lib/i18n/config";
import { getShowcaseApp } from "@/lib/showcase/data";
import { imgVariantProps } from "@/lib/optimizedImage";

// Three showcase apps (Sunil, 21 Dec 2026). Name and image come from the
// showcase records; the short card copy is the client's (homeBuilt.apps.*).
const APP_SLUGS = ["luden", "plazo", "ruta-del-tramite"];

export default function BuiltWithSection({ lang = "en" }) {
  const t = getServerT(lang);
  const apps = APP_SLUGS.map((slug) => getShowcaseApp(slug, lang)).filter(Boolean);
  if (!apps.length) return null;

  return (
    <section aria-labelledby="built-title" className="bg-[#FAFBFD] px-4 pb-[clamp(56px,7vw,96px)] sm:px-6">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="block text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#C2570C]">
              {t("homeBuilt.eyebrow")}
            </span>
            <h2
              id="built-title"
              className="mt-3 max-w-[14em] text-balance text-[clamp(30px,4.4vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0B1B3A]"
            >
              {t("homeBuilt.title")}
            </h2>
          </div>
          <a href={localePath(lang, "/showcase/")} className="font-bold text-[#093CAD] hover:underline">
            {t("homeBuilt.link")} <span className="inline-block rtl:-scale-x-100" aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* Phones: sideways swipe row (82% cards, snap). Tablets: one centred
            column (max 520px). From 900px: three columns. */}
        <ul className="-mx-4 mt-8 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-auto sm:mt-11 sm:grid sm:max-w-[520px] sm:grid-cols-1 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 min-[56.25rem]:max-w-none min-[56.25rem]:grid-cols-3">
          {apps.map((app) => (
            <li key={app.slug} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <a
                href={localePath(lang, `/showcase/${app.slug}/`)}
                className="block h-full overflow-hidden rounded-[20px] border border-[#E3E8F2] bg-white transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_18px_40px_rgba(11,27,58,.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] motion-reduce:hover:translate-y-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-made WebP variants */}
                <img
                  src={app.image}
                  {...imgVariantProps(app.image)}
                  sizes="(max-width: 640px) 82vw, (max-width: 900px) 520px, 360px"
                  alt={t("homeBuilt.imageAlt").replace("{name}", app.name)}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full border-b border-[#E3E8F2] object-cover object-top"
                />
                <div className="px-5 pb-[22px] pt-[18px]">
                  <b className="text-lg text-[#0B1B3A]">{app.name}</b>
                  <small className="mt-0.5 block text-[13px] text-[#6B7891]">
                    {t(`homeBuilt.apps.${app.slug}.meta`)}
                  </small>
                  <p className="mt-2.5 text-sm text-[#51607A] sm:text-[15px]">{t(`homeBuilt.apps.${app.slug}.text`)}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
