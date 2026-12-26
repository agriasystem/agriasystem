import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import { Feature, Problem, SplitHero } from '@/components/v2/Illustrated';
import LinkGrid from '@/components/v2/SubServices';
import Swipe from '@/components/v2/Swipe';
import { Label, Section, TextLink, Wrap, stagger, whole } from '@/components/v2/ui';
import { BenefitsPanel, CheckList, CtaFinal, DirectAnswer, Faq, FormDefaults, SectionHead, StepsRow } from '@/components/v2/sections';
import { common, getSubService, menuExtras, subServicePath, subServices, subServicesOf } from '@/content/v2/subservices';
import { common as serviceCommon, getService, servicePath } from '@/content/v2/services';
import { illustrations } from '@/content/v2/illustrations';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di un sotto-servizio: /servizi/<servizio>/<slug>. Un solo modello,
// testi in content/v2/subservices.js, esempi illustrati in
// content/v2/illustrations.js (accanto al problema e a metà pagina).
export const dynamicParams = false;
export const generateStaticParams = () => subServices.map((item) => ({ slug: item.parent, sub: item.slug }));

const AUDIENCE = 'Strutture ricettive, ristoranti, cantine e frantoi';

export async function generateMetadata(props) {
  const params = await props.params;
  const item = getSubService(params.slug, params.sub);
  if (!item) return {};
  return pageMetadata({ ...item.meta, path: subServicePath(item) });
}

export default async function SubServicePage(props) {
  const params = await props.params;
  const item = getSubService(params.slug, params.sub);
  if (!item) notFound();
  const parent = getService(item.parent);
  const path = subServicePath(item);
  const scenes = illustrations[item.slug];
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

      <SplitHero crumbs={crumbs} label={common.eyebrow} h1={item.hero.h1} sub={item.hero.sub} scene={item.scene} cta={item.key} path={path} goal={item.goal} />

      <DirectAnswer {...item.answer} split />

      <Problem title={item.economics.title} text={item.economics.text} scene={scenes.problem}>
        <BenefitsPanel {...item.includes} className="" />
      </Problem>

      <Section aria-labelledby="nel-vostro-settore">
        <Wrap>
          <SectionHead title={common.usesTitle} id="nel-vostro-settore" />
          <Swipe label={serviceCommon.audienceLabel} item="w-[78%]" grid={`sm:grid-cols-2 ${item.uses.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {item.uses.map((use, i) => (
              <div key={use.sector} data-reveal style={stagger(i)} className="v2-tile !p-5">
                <Label as="h3" className="!text-agria-green-dark">
                  {use.sector}
                </Label>
                <p className="mt-3 text-base leading-relaxed text-agria-graphite sm:mt-4">{whole(use.text)}</p>
              </div>
            ))}
          </Swipe>
        </Wrap>
      </Section>

      <Feature {...scenes.feature} />

      <Section aria-labelledby="come-lavoriamo">
        <Wrap>
          <SectionHead title={common.stepsTitle} id="come-lavoriamo" />
          <StepsRow items={item.steps} />
          <div className={`mt-8 grid gap-4 sm:mt-4 ${item.proof ? 'lg:grid-cols-2' : ''}`}>
            <div data-reveal className="v2-panel p-5 sm:p-10">
              <Label>{common.adviceLabel}</Label>
              <h2 className="mt-4 text-v2-h3 text-agria-graphite">{item.advice.title}</h2>
              <p className="mt-3 max-w-[46rem] text-[1.0625rem] leading-relaxed text-agria-grey">{whole(item.advice.text)}</p>
              {item.advice.link && (
                <TextLink href={item.advice.link.href} className="mt-5">
                  {item.advice.link.label}
                </TextLink>
              )}
            </div>
            {item.proof && (
              <div data-reveal className="rounded-v2-panel border border-agria-border p-5 sm:p-10">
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
          <div data-reveal className="mt-4 grid gap-6 rounded-v2-panel border border-agria-border p-5 sm:p-8 lg:grid-cols-[1fr_2fr]">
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
