import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import { Arrow, Label, Section, TextLink, Wrap, ready, stagger } from '@/components/v2/ui';
import { BenefitsPanel, CtaFinal, DirectAnswer, Faq, FormDefaults, HeroButtons, PageHero, SectionHead } from '@/components/v2/sections';
import { common, getSolution, solutions, solutionPath } from '@/content/v2/solutions';
import { getService, servicePath } from '@/content/v2/services';
import { getSector, sectorPath } from '@/content/v2/sectors';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di una soluzione (Prompt 38, punto 7.4): si parte dall'obiettivo, i
// servizi arrivano dopo. Testi: content/v2/solutions.js.
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((solution) => ({ slug: solution.slug }));

export function generateMetadata({ params }) {
  const solution = getSolution(params.slug);
  if (!solution) return {};
  return pageMetadata({ ...solution.meta, path: solutionPath(solution.slug) });
}

export default function SolutionPage({ params }) {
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
  const sectorLinks = solution.sectors.links.map(getSector).filter(Boolean);

  return (
    <>
      <JsonLd data={graph([webPageNode({ ...solution.meta, path, extra: { dateModified: solution.updated } }), breadcrumbNode(schemaCrumbs), serviceNode({ name: solution.title, description: solution.answer.a, path, serviceType: solution.serviceType, audience: sectorLinks.map((sector) => sector.schema.audience).join('; ') }), faq.length ? faqNode(faq, path) : null])} />
      <FormDefaults sector={solution.form?.sector} goal={solution.form?.goal} />
      <PageHero crumbs={crumbs} label={common.label} h1={solution.hero.h1} wide h1Width="max-w-[17em]" sub={solution.hero.sub}>
        <HeroButtons cta={solution.key} path={path} sector={solution.form?.sector} goal={solution.form?.goal} link={solution.heroLink} />
      </PageHero>

      <DirectAnswer {...solution.answer} split />

      <Section aria-labelledby="problema">
        <Wrap>
          <SectionHead label={common.problemLabel} title={solution.economics.title} text={solution.economics.text} id="problema" className="!mb-0" />
        </Wrap>
      </Section>

      <Section aria-labelledby="come">
        <Wrap>
          <SectionHead title={common.stepsTitle} id="come" />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {solution.steps.map((step, i) => {
              const service = step.service ? getService(step.service) : null;
              return (
                <li key={step.title} data-reveal style={stagger(i)} className="v2-panel flex flex-col p-6 sm:p-7">
                  <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-6 text-lg font-medium leading-snug text-agria-graphite">{step.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-agria-grey">{step.text}</p>
                  {service && (
                    <TextLink href={servicePath(service.slug)} className="mt-auto pt-6">
                      {service.title}
                    </TextLink>
                  )}
                </li>
              );
            })}
          </ol>
          <BenefitsPanel title={common.benefitsTitle} items={solution.benefits} />
        </Wrap>
      </Section>

      <Section aria-labelledby="settori">
        <Wrap className="grid gap-4 lg:grid-cols-2">
          <div data-reveal className="v2-panel p-6 sm:p-10">
            <h2 id="settori" className="text-v2-h3 text-agria-graphite">
              {common.sectorsTitle}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-agria-graphite">{solution.sectors.text}</p>
            <ul className="mt-6 space-y-2">
              {sectorLinks.map((sector) => (
                <li key={sector.slug}>
                  <Link href={sectorPath(sector.slug)} className="v2-focus v2-hover flex min-h-[52px] items-center justify-between gap-4 rounded-v2-tile bg-agria-white px-4 font-medium text-agria-graphite">
                    {sector.name}
                    <span className="text-agria-green-dark">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="rounded-v2-panel border border-agria-border p-6 sm:p-10">
            <Label as="h2">{solution.example.real ? common.exampleReal : common.exampleFlow}</Label>
            <p className="mt-4 text-lg leading-relaxed text-agria-graphite">{solution.example.text}</p>
            {solution.example.link && (
              <TextLink href={solution.example.link.href} className="mt-6">
                {solution.example.link.label}
              </TextLink>
            )}
          </div>
        </Wrap>
      </Section>

      <Faq items={faq} />
      <CtaFinal path={path} cta={`${solution.key}-finale`} sector={solution.form?.sector} goal={solution.form?.goal} />
    </>
  );
}
