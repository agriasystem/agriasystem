import PromoPage from '@/components/agria/promo/PromoPage';
import VisitBeacon from '@/components/agria/promo/VisitBeacon';
import { courtesy } from '@/content/agria/promo';
import { site } from '@/lib/data';
import { getPromo } from '@/lib/promo';
import { pageMetadata } from '@/lib/seo';

// Promo del mese: contenuti da Agria Commercial (lib/promo.js), rigenerati ogni
// 5 minuti. Esclusa dai motori di ricerca (qui e in next.config.js, con
// Referrer-Policy no-referrer) e fuori da sitemap, menu e footer. Il codice
// personale (?t=) lo legge solo il browser: la pagina è uguale per tutti.
export const revalidate = 300;

export async function generateMetadata() {
  const { promo } = await getPromo();
  return pageMetadata({
    title: promo?.titolo ?? 'Agria System',
    description: promo ? promo.sottotitolo ?? promo.invito ?? site.positioning : courtesy.title,
    path: '/promo',
    // 1080 × 1350: il formato fisso dell'immagine principale del kit
    image: promo?.immagine ? { url: promo.immagine, width: 1080, height: 1350 } : undefined,
    robots: { index: false, follow: false },
  });
}

export default async function Page() {
  const { promo, contatto } = await getPromo();
  return (
    <>
      <PromoPage promo={promo} contatto={contatto} />
      <VisitBeacon />
    </>
  );
}
