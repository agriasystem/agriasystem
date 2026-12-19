import LegalPage from '@/components/v2/LegalPage';
import { legalPages } from '@/content/agria/legale';
import { agriaPageMetadata } from '@/lib/seo';

const page = legalPages.cookie;

export const metadata = agriaPageMetadata(page.meta);

export default function CookiePolicyPage() {
  return <LegalPage page={page} id="cookie-policy" />;
}
