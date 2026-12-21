import Page from '../../register/page';
import { getLocalizedMetadata } from '@/lib/metadata';
import { NOINDEX_ROBOTS } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { ...(await getLocalizedMetadata(lang, 'register')), robots: NOINDEX_ROBOTS };
}

export default Page;
