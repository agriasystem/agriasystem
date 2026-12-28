import PromoPage from '@/components/agria/promo/PromoPage';
import VisitBeacon from '@/components/agria/promo/VisitBeacon';
import { courtesy, preview } from '@/content/agria/promo';
import { site } from '@/lib/data';
import { getPromo } from '@/lib/promo';
import { absoluteUrl, pageMetadata } from '@/lib/seo';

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
    // anteprima del link: sempre l'immagine orizzontale fissa (content/agria/promo.js)
    image: preview,
    twitter: { images: [{ url: absoluteUrl(preview.url), alt: preview.alt }] },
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
