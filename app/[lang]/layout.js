import { ENABLED_LANGS, getLocale } from '@/lib/i18n/config';
import { LANG_PROVIDERS } from '@/lib/i18n/providers';
import { langFontCss } from '@/lib/i18n/fonts';

export function generateStaticParams() {
  return ENABLED_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const Provider = LANG_PROVIDERS[lang];
  const fontCss = langFontCss(getLocale(lang));
  const content = Provider ? <Provider>{children}</Provider> : children;
  return (
    <>
      {fontCss && <style>{fontCss}</style>}
      {content}
    </>
  );
}
