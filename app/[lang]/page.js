import Page from '../page';
import { getLocalizedMetadata } from '@/lib/metadata';
import { metadata as layoutMetadata } from '../layout';
import { ENABLED_LANGS } from '@/lib/i18n/config';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getLocalizedMetadata(lang, 'home', layoutMetadata);
}

export function generateStaticParams() {
  return ENABLED_LANGS.map((lang) => ({ lang }));
}

export default Page;
