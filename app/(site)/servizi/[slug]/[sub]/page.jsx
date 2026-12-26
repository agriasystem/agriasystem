import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import Scene from '@/components/v2/Scene';
import LinkGrid from '@/components/v2/SubServices';
import { Breadcrumbs, Label, Section, TextLink, Title, Wrap, stagger } from '@/components/v2/ui';
import { BenefitsPanel, CheckList, CtaFinal, DirectAnswer, Faq, FormDefaults, HeroButtons, SectionHead, StepsRow } from '@/components/v2/sections';
import { common, getSubService, menuExtras, subServicePath, subServices, subServicesOf } from '@/content/v2/subservices';
import { common as serviceCommon, getService, servicePath } from '@/content/v2/services';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di un sotto-servizio: /servizi/<servizio>/<slug>. Un solo modello,
// testi in content/v2/subservices.js. Apertura a due colonne: testo e scena.
export const dynamicParams = false;
export const generateStaticParams = () => subServices.map((item) => ({ slug: item.parent, sub: item.slug }));

const AUDIENCE = 'Strutture ricettive, ristoranti, cantine e frantoi';

export function generateMetadata({ params }) {
  const item = getSubService(params.slug, params.sub);
  if (!item) return {};
  return pageMetadata({ ...item.meta, path: subServicePath(item) });
}

export default function SubServicePage({ params }) {
  const item = getSubService(params.slug, params.sub);
  if (!item) notFound();
  const parent = getService(item.parent);
  const path = subServicePath(item);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: 'Servizi', path: '/servizi' },
    { name: parent.title, path: servicePath(parent.slug) },
    { name: item.title, path },
  ];
  const siblings = [
    { href: servicePath(parent.slug), title: parent.title, line: parent.result, icon: parent.icon },
    ...subServicesOf(item.parent)
      .filter((other) => other.slug !== item.slug)
      .map((other) => ({ href: subServicePath(other), title: other.title, line: other.line, icon: other.icon })),
    ...(menuExtras[item.parent] || []),
  ];

  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({ ...item.meta, path, extra: { dateModified: item.updated } }),
          breadcrumbNode(crumbs),
          serviceNode({ name: item.title, description: item.answer.a, path, serviceType: item.serviceType, audience: AUDIENCE }),
          faqNode(item.faq, path),
        ])}
      />
      <FormDefaults goal={item.goal} />

      <section className="bg-agria-white pb-v2-sec pt-[6.75rem] md:pt-[8.5rem]">
        <Wrap>
          <Breadcrumbs items={crumbs} className="mb-8 lg:mb-10" align="start" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
            <div>
              <Label className="mb-4">{common.eyebrow}</Label>
              <Title as="h1" size="page" title={item.hero.h1} className="text-balance" />
              <p className="mt-6 max-w-[36rem] text-pretty text-[1.125rem] leading-relaxed text-agria-grey sm:text-[1.25rem]">{item.hero.sub}</p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <HeroButtons cta={item.key} path={path} goal={item.goal} />
              </div>
            </div>
            <Scene scene={item.scene} className="min-h-[380px] lg:min-h-[520px]" />
          </div>
        </Wrap>
      </section>

      <DirectAnswer {...item.answer} split />

      <Section aria-labelledby="problema">
        <Wrap>
          <SectionHead title={item.economics.title} text={item.economics.text} id="problema" />
          <BenefitsPanel {...item.includes} className="" />
        </Wrap>
      </Section>

      <Section aria-labelledby="nel-vostro-settore">
        <Wrap>
          <SectionHead title={common.usesTitle} id="nel-vostro-settore" />
          <ul className={`grid gap-3 sm:grid-cols-2 ${item.uses.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {item.uses.map((use, i) => (
              <li key={use.sector} data-reveal style={stagger(i)} className="v2-tile !p-5">
                <Label as="h3" className="!text-agria-green-dark">
                  {use.sector}
                </Label>
                <p className="mt-4 text-base leading-relaxed text-agria-graphite">{use.text}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>

      <Section aria-labelledby="come-lavoriamo">
        <Wrap>
          <SectionHead title={common.stepsTitle} id="come-lavoriamo" />
          <StepsRow items={item.steps} />
          <div className={`mt-4 grid gap-4 ${item.proof ? 'lg:grid-cols-2' : ''}`}>
            <div data-reveal className="v2-panel p-6 sm:p-10">
              <Label>{common.adviceLabel}</Label>
              <h2 className="mt-4 text-v2-h3 text-agria-graphite">{item.advice.title}</h2>
              <p className="mt-3 max-w-[46rem] text-[1.0625rem] leading-relaxed text-agria-grey">{item.advice.text}</p>
              {item.advice.link && (
                <TextLink href={item.advice.link.href} className="mt-5">
                  {item.advice.link.label}
                </TextLink>
              )}
            </div>
            {item.proof && (
              <div data-reveal className="rounded-v2-panel border border-agria-border p-6 sm:p-10">
                <Label className="!text-agria-green-dark">{common.proofLabel}</Label>
                <p className="mt-4 text-pretty text-[1.1875rem] leading-relaxed text-agria-graphite">{item.proof.text}</p>
                {item.proof.link && (
                  <TextLink href={item.proof.link.href} className="mt-5">
                    {item.proof.link.label}
                  </TextLink>
                )}
              </div>
            )}
          </div>
          <div data-reveal className="mt-4 grid gap-6 rounded-v2-panel border border-agria-border p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-v2-h3 text-agria-graphite">{serviceCommon.facts.title}</h2>
            <div>
              <CheckList items={serviceCommon.facts.items} className="sm:columns-2 sm:gap-8 [&>li]:break-inside-avoid" />
              <p className="mt-6 border-t border-agria-border pt-5 text-base leading-relaxed text-agria-grey">
                {parent.care.text}{' '}
                <a href="/servizi/agria-care" className="v2-link">
                  {serviceCommon.careLink}
                </a>
              </p>
            </div>
          </div>
        </Wrap>
      </Section>

      <Faq title={serviceCommon.faqTitle} items={item.faq} />

      <Section aria-labelledby="vicini">
        <Wrap>
          <SectionHead title={common.siblingsTitle} id="vicini" />
          <LinkGrid items={siblings} />
        </Wrap>
      </Section>

      <CtaFinal path={path} cta={`${item.key}-finale`} goal={item.goal} />
    </>
  );
}
