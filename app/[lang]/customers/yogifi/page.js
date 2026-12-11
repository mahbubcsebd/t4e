import Page from '../../../customers/yogifi/page';
import { getCustomerStoryMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getCustomerStoryMetadata(lang, 'yogifi');
}

export default Page;
