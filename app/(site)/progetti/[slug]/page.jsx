import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import ProjectTour from '@/components/agria/progetti/ProjectTour';
import { ButtonLink, Label, Section, Tags, TextLink, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, FormDefaults, PageHero, ProjectCard, SectionHead } from '@/components/v2/sections';
import { getProject, labels as projectLabels, projects, projectPath } from '@/content/v2/projects';
import { getSector } from '@/content/v2/sectors';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, projectNode, webPageNode } from '@/lib/schema';

// Pagina di un progetto (Prompt 38, punti 4.2.13 e 7.5): apertura, copertina,
// cosa abbiamo fatto, tour sulle schermate vere, numeri con la fonte.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }));

export function generateMetadata({ params }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMetadata({ ...project.meta, path: projectPath(project.slug) });
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const path = projectPath(project.slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: 'Progetti', path: '/progetti' },
    { name: project.name, path },
  ];
  const others = projects.filter((item) => item.slug !== project.slug);
  const sector = getSector(project.sector);

  const cover = (
    <Wrap className="mt-10 md:mt-14">
      <div data-reveal className="v2-panel p-3 sm:p-6 lg:p-10">
        <div className="overflow-hidden rounded-v2-card border border-agria-border bg-agria-white">
          <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} priority sizes="(min-width: 1320px) 1190px, 92vw" className="w-full" />
        </div>
      </div>
    </Wrap>
  );

  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({ ...project.meta, path, extra: { dateModified: project.updated } }),
          breadcrumbNode(crumbs),
          projectNode({ name: `Sito di ${project.name}`, description: project.meta.description, url: project.url, business: project.business, path, dateModified: project.updated }),
        ])}
      />
      <FormDefaults sector={sector?.formSector} />
      <PageHero crumbs={crumbs} label={project.label} h1={project.name} sub={project.intro} after={cover} className="!pb-10">
        <ButtonLink href={project.url} external size="lg" data-cta={`${project.key}-visita`}>
          {projectLabels.visit}
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="fatto">
        <Wrap className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <Label className="mb-3">{projectLabels.services}</Label>
            <Tags items={project.tags} />
            <p id="fatto" className="mt-8 text-pretty text-v2-h3 text-agria-graphite sm:text-[1.75rem] sm:leading-[1.25]">
              {project.manifesto}
            </p>
          </div>
          <div>
            <h2 className="v2-label mb-4">{projectLabels.done}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.done.map((item, i) => (
                <li key={item.title} data-reveal style={stagger(i)} className="v2-tile !p-5">
                  <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-5 text-lg font-medium leading-snug text-agria-graphite">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-agria-grey">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="anteprima">
        <Wrap>
          <div className="v2-panel p-4 sm:p-8 lg:p-12">
            <SectionHead title={projectLabels.preview.title} text={projectLabels.preview.text} id="anteprima" />
            <ProjectTour project={{ domain: project.domain, panel: project.tour.panel, points: project.tour.points }} labels={projectLabels.tour} />
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="in-breve">
        <Wrap>
          <div data-reveal className="rounded-v2-panel bg-agria-ink p-6 text-agria-white sm:p-10">
            <h2 id="in-breve" className="v2-label !text-agria-white/55">
              {projectLabels.facts}
            </h2>
            <dl className="mt-6 grid gap-8 md:grid-cols-3">
              {project.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end gap-2 border-t border-agria-white/15 pt-5">
                  <dt>
                    <span className="block text-base leading-snug text-agria-white/85">{fact.label}</span>
                    {fact.source && <span className="mt-2 block font-agria-mono text-[11px] uppercase tracking-[0.04em] text-agria-white/50">{fact.source}</span>}
                  </dt>
                  <dd className="text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.02em] text-agria-green-bright">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <ButtonLink href={project.url} external data-cta={`${project.key}-visita`}>
                {projectLabels.visit}
              </ButtonLink>
            </div>
          </div>
        </Wrap>
      </Section>

      {others.length > 0 && (
        <Section aria-labelledby="altri">
          <Wrap>
            <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="altri" className="text-v2-h2 text-agria-graphite">
                {others.length === 1 ? projectLabels.other : projectLabels.explore}
              </h2>
              <TextLink href="/progetti">{projectLabels.back}</TextLink>
            </div>
            <div className="grid gap-4">
              {others.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </Wrap>
        </Section>
      )}
      <CtaFinal path={path} cta={`${project.key}-finale`} sector={sector?.formSector} />
    </>
  );
}
