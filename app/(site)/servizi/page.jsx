import Link from 'next/link';
import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from '@/components/v2/Icon';
import { Arrow, Section, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, Faq, HeroButtons, PageHero, SectionHead, ServiceTile } from '@/components/v2/sections';
import { allServices, index } from '@/content/v2/services';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

// Indice di servizi e soluzioni (Prompt 38, punto 7.3). /soluzioni rimanda qui
// (#soluzioni).
const PATH = '/servizi';
const META = { ...index.meta, path: PATH };
export const metadata = pageMetadata(META);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Servizi', path: PATH },
];

export default function ServicesIndex() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...META, type: 'CollectionPage', extra: { dateModified: index.updated } }), breadcrumbNode(crumbs), faqNode(index.faq, PATH)])} />
      <PageHero crumbs={crumbs} h1={index.hero.title} sub={index.hero.sub}>
        <HeroButtons cta="servizi" path={PATH} />
      </PageHero>
      <Section className="!pt-0" aria-label={index.servicesLabel}>
        <Wrap>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service, i) => (
              <ServiceTile key={service.slug} service={service} i={i} heading="h2" />
            ))}
          </div>
        </Wrap>
      </Section>
      <Section id="soluzioni" className="scroll-mt-28" aria-labelledby="soluzioni-titolo">
        <Wrap>
          <div className="v2-panel p-5 sm:p-8 lg:p-12">
            <SectionHead label={index.solutions.label} title={index.solutions.title} id="soluzioni-titolo" />
            <ul className="grid gap-3 md:grid-cols-2">
              {solutions.map((solution, i) => (
                <li key={solution.slug} data-reveal style={stagger(i)}>
                  <Link href={solutionPath(solution.slug)} className="v2-focus v2-hover flex h-full items-center gap-4 rounded-v2-card border border-agria-border bg-agria-white p-5 transition-colors hover:border-agria-grey/50">
                    <span aria-hidden="true" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark">
                      <Icon name={solution.icon} size={22} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium leading-snug text-agria-graphite">{solution.title}</span>
                      <span className="mt-1 block text-[0.9375rem] leading-snug text-agria-grey">{solution.line}</span>
                    </span>
                    <span className="text-agria-green-dark">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Section>
      <Faq items={index.faq} />
      <CtaFinal path={PATH} cta="servizi-finale" />
    </>
  );
}
