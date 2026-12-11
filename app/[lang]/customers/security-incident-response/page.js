import Page from '../../../customers/security-incident-response/page';
import { getCustomerStoryMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return getCustomerStoryMetadata(lang, 'security-incident-response');
}

export default Page;
