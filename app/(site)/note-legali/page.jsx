import LegalPage from '@/components/v2/LegalPage';
import { legalPages } from '@/content/agria/legale';
import { agriaPageMetadata } from '@/lib/seo';

const page = legalPages.notes;

export const metadata = agriaPageMetadata(page.meta);

export default function NoteLegaliPage() {
  return <LegalPage page={page} id="note-legali" />;
}
