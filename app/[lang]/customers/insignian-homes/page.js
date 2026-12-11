import Page from '../../../customers/insignian-homes/page';
import { getCustomerStoryMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getCustomerStoryMetadata(lang, 'insignian-homes');
}

export default Page;
