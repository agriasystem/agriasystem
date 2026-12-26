import JsonLd from '@/components/agria/seo/JsonLd';
import { PageHero } from '@/components/v2/sections';
import { Section, Wrap } from '@/components/v2/ui';
import { sectors } from '@/content/v2/sectors';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';
import { agriaImageCredits } from '@/lib/agria-images';
import { ROBOTS_NOINDEX, pageMetadata } from '@/lib/seo';
import { graph, webPageNode } from '@/lib/schema';
import blogCredits from '@/public/images/blog/CREDITS.json';
import softwareCredits from '@/public/images/software/CREDITS.json';
import serviziCredits from '@/public/images/servizi/CREDITS.json';

// Crediti delle foto Unsplash, generati dai dati e limitati alle foto davvero
// pubblicate: quelle delle pagine dei settori (content/v2/sectors.js, chiavi del
// manifest content/agria/image-credits.json) e quelle degli articoli mantenuti.
// Parametri utm di Unsplash con il nome dell'applicazione Agria.
const PAGE = {
  title: 'Crediti fotografici | Agria System',
  description: 'Autori e collegamenti delle foto Unsplash pubblicate sul sito di Agria System. Le foto del team sono originali.',
  path: '/crediti-immagini',
};
const COPY = {
  label: 'ATTRIBUZIONE',
  title: 'Crediti fotografici',
  lead: 'Le fotografie di questo sito provengono da Unsplash, tranne le foto del team, che sono originali. Qui trovate autore e collegamento per ciascuna foto Unsplash.',
  license: ['Fotografie pubblicate con la ', 'licenza Unsplash', '.'],
  by: 'Foto di',
  view: 'Guardate la foto',
};

export const metadata = pageMetadata({ ...PAGE, robots: ROBOTS_NOINDEX });

const UTM_SOURCE = 'agria_website';
const withUtm = (url) => {
  const u = new URL(url);
  u.searchParams.set('utm_source', UTM_SOURCE);
  u.searchParams.set('utm_medium', 'referral');
  return u.toString();
};

const postImages = KEPT_POSTS.map((slug) => getPost(slug)?.featuredImage || '');
const published = postImages.join(' ');
const sectorKeys = sectors.map((sector) => sector.photo?.key).filter(Boolean);
const legacy = [
  ['blog', blogCredits],
  ['software', softwareCredits],
  ['servizi', serviziCredits],
].flatMap(([dir, list]) => list.filter((c) => published.includes(`/images/${dir}/${c.slug}.`)));
// foto del manifest: quelle dei settori e quelle usate dagli articoli (URL Unsplash)
const pipeline = agriaImageCredits().filter((c) => sectorKeys.includes(c.key) || c.key.startsWith('blog/'));

const credits = [...legacy, ...pipeline]
  .map((c) => ({ photographer: c.photographer, profileUrl: withUtm(c.profileUrl), photoUrl: withUtm(c.photoUrl) }))
  .filter((c, i, all) => all.findIndex((o) => o.photoUrl === c.photoUrl) === i)
  .sort((a, b) => a.photographer.localeCompare(b.photographer, 'it'));

const LINK = 'v2-hit v2-focus rounded-sm font-medium text-agria-green-dark underline-offset-4 hover:underline';

export default function CreditiImmaginiPage() {
  return (
    <>
      <JsonLd data={graph(webPageNode({ ...PAGE, breadcrumb: false }))} />
      <PageHero label={COPY.label} h1={COPY.title} sub={COPY.lead} className="!pb-8" />
      <Section className="!pt-0" aria-label={COPY.title}>
        <Wrap narrow>
          <p className="text-base text-agria-grey">
            {COPY.license[0]}
            <a href={withUtm('https://unsplash.com/license')} className={LINK} target="_blank" rel="noopener noreferrer">
              {COPY.license[1]}
            </a>
            {COPY.license[2]}
          </p>
          <ul className="mt-8 divide-y divide-agria-border border-y border-agria-border">
            {credits.map((c) => (
              <li key={c.photoUrl} className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
                <span className="text-agria-graphite">
                  {COPY.by}{' '}
                  <a href={c.profileUrl} className={LINK} target="_blank" rel="noopener noreferrer">
                    {c.photographer}
                  </a>
                </span>
                <a href={c.photoUrl} className={`${LINK} !text-agria-grey`} target="_blank" rel="noopener noreferrer">
                  {COPY.view}
                </a>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>
    </>
  );
}
