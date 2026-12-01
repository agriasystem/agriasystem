import SectorPage from '@/components/agria/sector/SectorPage';
import { sectorPages } from '@/content/agria/settori';
import { agriaPageMetadata } from '@/lib/seo';

// Settore Ristorazione (Prompt 36): stesso template delle altre pagine settore.
const sector = sectorPages.ristorazione;
const others = Object.values(sectorPages).filter((other) => other.key !== sector.key);

export const metadata = agriaPageMetadata(sector.meta);

export default function RistorazionePage() {
  return <SectorPage sector={sector} others={others} />;
}
