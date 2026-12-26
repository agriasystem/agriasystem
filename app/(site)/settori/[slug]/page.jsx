import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import AgriaImage from '@/components/agria/media/AgriaImage';
import PhotoCredit from '@/components/agria/media/PhotoCredit';
import { Problem } from '@/components/v2/Illustrated';
import Swipe from '@/components/v2/Swipe';
import { Arrow, Label, Section, Wrap, ready, whole } from '@/components/v2/ui';
import { BenefitsPanel, CtaFinal, DirectAnswer, Faq, FormDefaults, HeroButtons, Insights, PageHero, ProjectCard, SectionHead, ServiceTile, StepsRow } from '@/components/v2/sections';
import { common, getSector, sectors, sectorPath } from '@/content/v2/sectors';
import { worlds } from '@/content/v2/home';
import { getService } from '@/content/v2/services';
import { getSolution, solutionPath } from '@/content/v2/solutions';
import { getProjectByKey, labels as projectLabels } from '@/content/v2/projects';
import { labels } from '@/content/v2/site';
import { agriaImage } from '@/lib/agria-images';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di un settore (Prompt 38, punto 7.2): un solo modello, testi in
// content/v2/sectors.js.
// percorso del cliente, lo stesso del palco dei settori in home
const sceneOf = (slug) => {
  const { tone, steps } = worlds.items.find((item) => item.slug === slug);
  return { type: 'flow', tone, steps: steps.map((step, i) => ({ ...step, human: i === steps.length - 1 })) };
};

export const dynamicParams = false;
export const generateStaticParams = () => sectors.map((sector) => ({ slug: sector.slug }));

export async function generateMetadata(props) {
  const params = await props.params;
  const sector = getSector(params.slug);
  if (!sector) return {};
  return pageMetadata({ ...sector.meta, path: sectorPath(sector.slug) });
}

function Photo({ photo, name }) {
  const image = photo.key ? agriaImage(photo.key) : { src: photo.src, alt: photo.alt || '' };
  return (
    <Wrap className="mt-10 md:mt-14">
      <figure data-reveal>
        <div className="relative aspect-[4/3] overflow-hidden rounded-v2-panel bg-agria-offwhite sm:aspect-[21/9]">
          <AgriaImage src={image.src} alt={image.alt || name} fill priority sizes="(min-width: 1320px) 1272px, 94vw" quality={image.quality} className="v2-zoom object-cover" />
        </div>
        {image.credit && (
          <figcaption className="mt-2 text-right">
            <PhotoCredit credit={image.credit} />
          </figcaption>
        )}
      </figure>
    </Wrap>
  );
}

export default async function SectorPage(props) {
  const params = await props.params;
  const sector = getSector(params.slug);
  if (!sector) notFound();
  const path = sectorPath(sector.slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: 'Settori', path: '/settori' },
    { name: sector.name, path },
  ];
  const faq = sector.faq.items.filter(ready);
  const project = sector.project ? getProjectByKey(sector.project) : null;
  const solutionLinks = (sector.services.solutions || []).map(getSolution).filter(Boolean);

  return (
    <>
      <JsonLd data={graph([webPageNode({ ...sector.meta, path, extra: { dateModified: sector.updated } }), breadcrumbNode(crumbs), serviceNode({ name: sector.schema.serviceType, description: sector.answer.a, path, ...sector.schema }), faq.length ? faqNode(faq, path) : null])} />
      <FormDefaults sector={sector.formSector} />
      <PageHero crumbs={crumbs} label={sector.label} h1={sector.hero.h1} wide h1Width="max-w-[17em]" sub={sector.hero.sub} after={<Photo photo={sector.photo} name={sector.name} />} className="!pb-10">
        <HeroButtons cta={sector.key} path={path} sector={sector.formSector} link={sector.heroLink} />
      </PageHero>
      <DirectAnswer {...sector.answer} />

      <Problem title={sector.economics.title} text={sector.economics.text} scene={sceneOf(sector.slug)}>
        <Swipe label={common.problemsLabel} grid="sm:grid-cols-1">
          {sector.problems.map((problem, i) => (
            <div key={problem.title} data-reveal className="v2-panel grid content-start gap-4 p-4 sm:gap-5 sm:p-7 lg:grid-cols-[0.8fr_1fr_1fr] lg:gap-8">
              <div className="flex gap-3 sm:gap-4">
                <span className="mt-1 font-agria-mono text-xs text-agria-green-dark sm:mt-1.5">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-medium leading-snug text-agria-graphite sm:text-[1.375rem]">{whole(problem.title)}</h3>
              </div>
              <div>
                <Label>{common.dayLabel}</Label>
                <p className="mt-2 text-base leading-relaxed text-agria-grey">{whole(problem.day)}</p>
              </div>
              <div className="rounded-v2-tile bg-agria-white p-4">
                <Label className="!text-agria-green-dark">{common.changeLabel}</Label>
                <p className="mt-2 text-base leading-relaxed text-agria-graphite">{whole(problem.change)}</p>
              </div>
            </div>
          ))}
        </Swipe>
      </Problem>

      <Section aria-labelledby="come-funziona">
        <Wrap>
          <SectionHead title={sector.flow.title} id="come-funziona" />
          <StepsRow items={sector.flow.steps} />
          <BenefitsPanel {...sector.benefits} />
        </Wrap>
      </Section>

      <Section aria-labelledby="servizi">
        <Wrap>
          <SectionHead title={sector.services.title} id="servizi" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sector.services.items.map((item, i) => {
              const service = getService(item.service);
              return service ? <ServiceTile key={item.service} service={service} text={item.text} i={i} /> : null;
            })}
          </div>
          {solutionLinks.length > 0 && (
            <ul data-reveal className="mt-4 grid gap-3 md:grid-cols-2">
              {solutionLinks.map((solution) => (
                <li key={solution.slug}>
                  <Link href={solutionPath(solution.slug)} className="v2-focus v2-hover v2-press flex h-full items-center justify-between gap-4 rounded-v2-card border border-agria-border bg-agria-white p-5 hover:border-agria-grey/50">
                    <span>
                      <Label as="span">Soluzione</Label>
                      <span className="mt-2 block text-lg font-medium leading-snug text-agria-graphite">{solution.title}</span>
                      <span className="mt-1 block text-[0.9375rem] text-agria-grey">{solution.line}</span>
                    </span>
                    <span className="text-agria-green-dark">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Wrap>
      </Section>

      {project && (
        <Section aria-labelledby="progetto">
          <Wrap>
            <SectionHead label={projectLabels.eyebrow} title={common.projectTitle} id="progetto" />
            <ProjectCard project={project} />
          </Wrap>
        </Section>
      )}

      <Faq title={sector.faq.title} items={faq} />
      <Insights slugs={sector.posts} />
      <CtaFinal path={path} cta={`${sector.key}-finale`} sector={sector.formSector} />
    </>
  );
}
