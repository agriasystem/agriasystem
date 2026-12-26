import Link from 'next/link';
import JsonLd from '@/components/agria/seo/JsonLd';
import { Arrow, IconBox, Label, Section, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, DirectAnswer, HeroButtons, PageHero } from '@/components/v2/sections';
import { index, sectors, sectorPath } from '@/content/v2/sectors';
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
              <li key={sector.slug} data-reveal style={stagger(i)}>
                <Link href={sectorPath(sector.slug)} className="v2-panel v2-focus v2-hover flex h-full min-h-[260px] flex-col p-6 transition-colors hover:bg-agria-border/70 sm:p-8">
                  <span className="flex items-start justify-between gap-4">
                    <IconBox name={sector.icon} />
                    <Label as="span">{sector.strip}</Label>
                  </span>
                  <h2 className="mt-auto pt-10 text-v2-h3 text-agria-graphite sm:text-[1.75rem]">{sector.name}</h2>
                  <p className="mt-2 text-base text-agria-grey">{sector.clients}</p>
                  <p className="mt-4 text-lg leading-snug text-agria-graphite">{sector.cardLine}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-medium text-agria-green-dark">
                    {index.cardLink} <Arrow />
                  </span>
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
