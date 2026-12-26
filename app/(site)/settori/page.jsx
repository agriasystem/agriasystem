import Link from 'next/link';
import JsonLd from '@/components/agria/seo/JsonLd';
import Filari from '@/components/v2/Filari';
import { Arrow, IconBox, Section, Wrap, stagger, whole } from '@/components/v2/ui';
import { CtaFinal, DirectAnswer, HeroButtons, PageHero } from '@/components/v2/sections';
import { index, sectors, sectorPath } from '@/content/v2/sectors';
import { worlds } from '@/content/v2/home';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, itemListNode, webPageNode } from '@/lib/schema';

// Indice dei settori (Prompt 38, punto 7.2)
const PATH = '/settori';
const META = { ...index.meta, path: PATH };
export const metadata = pageMetadata(META);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Settori', path: PATH },
];

// fondo di ogni settore, lo stesso delle scene della home
const TONES = Object.fromEntries(worlds.items.map((item) => [item.slug, item.scene.tone]));

export default function SectorsIndex() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...META, type: 'CollectionPage', extra: { dateModified: index.updated } }), breadcrumbNode(crumbs), itemListNode(sectors.map((sector) => ({ name: sector.name, path: sectorPath(sector.slug) })), PATH)])} />
      <PageHero crumbs={crumbs} h1={index.hero.title} sub={index.hero.sub}>
        <HeroButtons cta="settori" path={PATH} />
      </PageHero>
      <Section className="!pt-0" aria-label="Settori">
        <Wrap>
          <ul className="grid gap-4 md:grid-cols-2">
            {sectors.map((sector, i) => (
              <li key={sector.slug} data-reveal data-lit style={stagger(i)}>
                <Link href={sectorPath(sector.slug)} className="v2-panel v2-focus v2-hover flex h-full flex-col p-2.5 hover:bg-agria-border/70 sm:p-3">
                  <div aria-hidden="true" className={`v2-scene v2-tone-${TONES[sector.slug]} flex min-h-[132px] items-end rounded-v2-card p-4 sm:min-h-[168px] sm:p-5`}>
                    <Filari />
                    <IconBox name={sector.icon} className="!h-12 !w-12 shadow-v2-pop" />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-4 pt-5 sm:px-5 sm:pb-6 sm:pt-7">
                    <h2 className="text-v2-h3 text-agria-graphite sm:text-[1.75rem]">{sector.name}</h2>
                    {sector.clients !== sector.name && <p className="mt-2 text-base text-agria-grey">{sector.clients}</p>}
                    <p className="mt-4 text-lg leading-snug text-agria-graphite">{whole(sector.cardLine)}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-medium text-agria-green-dark">
                      {index.cardLink} <Arrow />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>
      <DirectAnswer {...index.answer} split />
      <CtaFinal path={PATH} cta="settori-finale" />
    </>
  );
}
