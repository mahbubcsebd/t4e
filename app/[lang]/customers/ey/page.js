import Page from '../../../customers/ey/page';
import { getCustomerStoryMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getCustomerStoryMetadata(lang, 'ey');
}

export default Page;
