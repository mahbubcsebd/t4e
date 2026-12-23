import { ENABLED_LANGS, getLocale } from '@/lib/i18n/config';
import { LangProviderLoader } from '@/lib/i18n/providers';
import { langFontCss } from '@/lib/i18n/fonts';

export function generateStaticParams() {
  return ENABLED_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const fontCss = langFontCss(getLocale(lang));
  const content = <LangProviderLoader lang={lang}>{children}</LangProviderLoader>;
  return (
    <>
      {fontCss && <style>{fontCss}</style>}
      {content}
    </>
  );
}
