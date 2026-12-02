import Page, { metadata as fallbackMetadata } from '../../showcase/page';
import { getLocalizedMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getLocalizedMetadata(lang, 'showcase', fallbackMetadata);
}

export default Page;
