import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import { Problem, SplitHero } from '@/components/v2/Illustrated';
import { Arrow, Label, Section, TextLink, Wrap, ready, whole } from '@/components/v2/ui';
import { BenefitsPanel, CtaFinal, DirectAnswer, Faq, FormDefaults, Insights, SectionHead, StepsRow } from '@/components/v2/sections';
import { common, getSolution, solutions, solutionPath } from '@/content/v2/solutions';
import { getService, servicePath } from '@/content/v2/services';
import { getSector, sectorPath } from '@/content/v2/sectors';
import { illustrations } from '@/content/v2/illustrations';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di una soluzione (Prompt 38, punto 7.4): si parte dall'obiettivo, i
// servizi arrivano dopo. Testi: content/v2/solutions.js.
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((solution) => ({ slug: solution.slug }));

export async function generateMetadata(props) {
  const params = await props.params;
  const solution = getSolution(params.slug);
  if (!solution) return {};
  return pageMetadata({ ...solution.meta, path: solutionPath(solution.slug) });
}

export default async function SolutionPage(props) {
  const params = await props.params;
  const solution = getSolution(params.slug);
  if (!solution) notFound();
  const path = solutionPath(solution.slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: common.crumb.name, path: common.crumb.path },
    { name: solution.crumb, path },
  ];
  // nei dati strutturati la voce intermedia punta alla pagina, senza ancora
  const schemaCrumbs = crumbs.map((crumb) => ({ ...crumb, path: crumb.path.split('#')[0] }));
  const faq = solution.faq.filter(ready);
  const scenes = illustrations[solution.slug];
  const sectorLinks = solution.sectors.links.map(getSector).filter(Boolean);

  return (
    <>
      <JsonLd data={graph([webPageNode({ ...solution.meta, path, extra: { dateModified: solution.updated } }), breadcrumbNode(schemaCrumbs), serviceNode({ name: solution.title, description: solution.answer.a, path, serviceType: solution.serviceType, audience: sectorLinks.map((sector) => sector.schema.audience).join('; ') }), faq.length ? faqNode(faq, path) : null])} />
      <FormDefaults sector={solution.form?.sector} goal={solution.form?.goal} />
      <SplitHero crumbs={crumbs} label={common.label} h1={solution.hero.h1} sub={solution.hero.sub} scene={scenes.hero} cta={solution.key} path={path} sector={solution.form?.sector} goal={solution.form?.goal} link={solution.heroLink} />

      <DirectAnswer {...solution.answer} split />

      <Problem label={common.problemLabel} title={solution.economics.title} text={solution.economics.text} scene={scenes.problem} />

      <Section aria-labelledby="come">
        <Wrap>
          <SectionHead title={common.stepsTitle} id="come" />
          <StepsRow
            items={solution.steps}
            after={(step) => {
              const service = step.service ? getService(step.service) : null;
              return (
                service && (
                  <TextLink href={servicePath(service.slug)} className="mt-3 self-start sm:mt-auto sm:pt-5">
                    {service.title}
                  </TextLink>
                )
              );
            }}
          />
          <BenefitsPanel title={common.benefitsTitle} items={solution.benefits} />
        </Wrap>
      </Section>

      <Section aria-labelledby="settori">
        <Wrap className="grid gap-4 lg:grid-cols-2">
          <div data-reveal className="v2-panel p-5 sm:p-10">
            <h2 id="settori" className="text-v2-h3 text-agria-graphite">
              {common.sectorsTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-agria-graphite">{whole(solution.sectors.text)}</p>
            <ul className="mt-6 space-y-2">
              {sectorLinks.map((sector) => (
                <li key={sector.slug}>
                  <Link href={sectorPath(sector.slug)} className="v2-focus v2-hover v2-press flex min-h-[52px] items-center justify-between gap-4 rounded-v2-tile bg-agria-white px-4 font-medium text-agria-graphite">
                    {sector.name}
                    <span className="text-agria-green-dark">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-v2-panel border border-agria-border p-5 sm:p-10">
            <Label as="h2">{solution.example.real ? common.exampleReal : common.exampleFlow}</Label>
            <p className="mt-4 text-lg leading-relaxed text-agria-graphite">{whole(solution.example.text)}</p>
            {solution.example.link && (
              <TextLink href={solution.example.link.href} className="mt-6">
                {solution.example.link.label}
              </TextLink>
            )}
          </div>
        </Wrap>
      </Section>

      <Faq items={faq} />
      <Insights slugs={solution.posts} />
      <CtaFinal path={path} cta={`${solution.key}-finale`} sector={solution.form?.sector} goal={solution.form?.goal} />
    </>
  );
}
