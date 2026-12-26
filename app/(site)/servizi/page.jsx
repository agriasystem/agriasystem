import Link from 'next/link';
import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from '@/components/v2/Icon';
import { Arrow, IconBox, Section, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, Faq, HeroButtons, PageHero, SectionHead } from '@/components/v2/sections';
import { allServices, index, servicePath } from '@/content/v2/services';
import { menuExtras, subServicePath, subServicesOf } from '@/content/v2/subservices';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, itemListNode, webPageNode } from '@/lib/schema';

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
      <JsonLd data={graph([webPageNode({ ...META, type: 'CollectionPage', extra: { dateModified: index.updated } }), breadcrumbNode(crumbs), itemListNode(allServices.map((service) => ({ name: service.title, path: servicePath(service.slug) })), PATH), faqNode(index.faq, PATH)])} />
      <PageHero crumbs={crumbs} h1={index.hero.title} sub={index.hero.sub}>
        <HeroButtons cta="servizi" path={PATH} />
      </PageHero>
      <Section className="!pt-0" aria-label={index.servicesLabel}>
        <Wrap>
          <ul className="grid gap-3 lg:grid-cols-2">
            {allServices.map((service, i) => {
              const subs = [...subServicesOf(service.slug).map((item) => ({ href: subServicePath(item), title: item.title })), ...(menuExtras[service.slug] || [])];
              return (
                <li key={service.slug} data-reveal data-lit style={stagger(i % 2)} className="v2-panel flex flex-col p-5 sm:p-8">
                  <IconBox name={service.icon} />
                  <h2 className="mt-5 text-v2-h3 text-agria-graphite">
                    <Link href={servicePath(service.slug)} className="v2-focus v2-hover v2-hit inline-flex items-center gap-2 rounded-sm hover:text-agria-green-dark">
                      {service.title}
                      <Arrow />
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-[34rem] text-base leading-relaxed text-agria-grey">{service.result}</p>
                  {subs.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                      {subs.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="v2-focus v2-press inline-flex min-h-[44px] items-center rounded-v2-btn border border-agria-border bg-agria-white px-3.5 text-[0.9375rem] font-medium text-agria-graphite hover:border-agria-green-dark hover:text-agria-green-dark">
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </Wrap>
      </Section>
      <Section id="soluzioni" className="scroll-mt-28" aria-labelledby="soluzioni-titolo">
        <Wrap>
          <div className="v2-panel p-4 pt-6 sm:p-8 lg:p-12">
            <SectionHead label={index.solutions.label} title={index.solutions.title} id="soluzioni-titolo" />
            <ul className="grid gap-3 md:grid-cols-2">
              {solutions.map((solution, i) => (
                <li key={solution.slug} data-reveal data-lit style={stagger(i)}>
                  <Link href={solutionPath(solution.slug)} className="v2-focus v2-hover v2-press flex h-full items-center gap-4 rounded-v2-card border border-agria-border bg-agria-white p-4 sm:p-5 hover:border-agria-grey/50">
                    <span aria-hidden="true" className="v2-lamp inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark">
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
