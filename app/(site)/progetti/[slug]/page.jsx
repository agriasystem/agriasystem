import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import ProjectTour from '@/components/agria/progetti/ProjectTour';
import VillaStage from '@/components/v2/villa/VillaStage';
import { Breadcrumbs, ButtonLink, FormButton, Label, Rise, Section, Tags, TextLink, Title, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, FormDefaults, ProjectCard, SectionHead, StepsRow } from '@/components/v2/sections';
import { getProject, labels as projectLabels, projects, projectPath } from '@/content/v2/projects';
import { getSector } from '@/content/v2/sectors';
import { villa3d } from '@/content/v2/villa3d';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, projectNode, webPageNode } from '@/lib/schema';

// Pagina di un progetto (Prompt 38, punti 4.2.13 e 7.5): apertura, copertina,
// la vicenda in quattro passi, cosa abbiamo fatto, tour sulle schermate vere,
// numeri con la fonte. Villa Relax apre con il modello 3D al posto della copertina.
// Apertura su due colonne da desktop (Prompt 39, 3.2): a sinistra titolo e
// pulsanti, a destra i dati del progetto, tutti da content/v2/projects.js.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((project) => ({ slug: project.slug }));

export async function generateMetadata(props) {
  const params = await props.params;
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMetadata({ ...project.meta, path: projectPath(project.slug) });
}

export default async function ProjectPage(props) {
  const params = await props.params;
  const project = getProject(params.slug);
  if (!project) notFound();
  const path = projectPath(project.slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: projectLabels.crumb, path: '/progetti' },
    { name: project.name, path },
  ];
  const others = projects.filter((item) => item.slug !== project.slug);
  const sector = getSector(project.sector);

  const heroFacts = [
    sector && { label: projectLabels.heroFacts.sector, value: sector.name },
    { label: projectLabels.heroFacts.place, value: project.place },
    { label: projectLabels.heroFacts.done, tags: project.tags },
    { label: projectLabels.heroFacts.site, link: project.url, value: project.domain },
  ].filter(Boolean);

  const cover = (
    <Wrap className="mt-10 md:mt-14">
      <div data-reveal className="v2-panel p-3 sm:p-6 lg:p-10">
        <div className="overflow-hidden rounded-v2-card border border-agria-border bg-agria-white">
          <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} priority sizes="(min-width: 1320px) 1190px, 92vw" className="v2-zoom w-full" />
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
          projectNode({ name: `Sito di ${project.name}`, description: project.meta.description, url: project.url, business: project.business, path, dateModified: project.updated, keywords: project.tags.map((tag) => tag.toLowerCase()), image: project.cover.src }),
        ])}
      />
      <FormDefaults sector={sector?.formSector} />
      <section className="bg-agria-white pb-10 pt-[7.25rem] md:pt-[10rem]">
        <Wrap className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} className="mb-6 [&>ol]:justify-start" />
            <Label className="mb-4">{project.label}</Label>
            <Title as="h1" size="h1" title={project.name} className="v2-enter text-balance" />
            <p style={stagger(1, 90)} className="v2-enter mt-5 max-w-[40rem] text-pretty text-v2-sub text-agria-grey">{project.intro}</p>
            <div style={stagger(2, 90)} className="v2-enter mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <FormButton cta={`${project.key}-hero`} size="lg" sector={sector?.formSector} />
              <ButtonLink href={project.url} external variant="secondary" size="lg" arrow={false} data-cta={`${project.key}-visita`}>
                {projectLabels.visit}
              </ButtonLink>
            </div>
          </div>
          <dl style={stagger(3, 90)} className="v2-enter v2-panel divide-y divide-agria-border px-5 py-1 sm:px-8 sm:py-2">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[4.75rem_1fr] gap-3 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:py-4">
                <dt className="v2-label pt-0.5">{fact.label}</dt>
                <dd className="min-w-0 text-base leading-snug text-agria-graphite">
                  {fact.tags ? (
                    <Tags items={fact.tags} />
                  ) : fact.link ? (
                    <a href={fact.link} target="_blank" rel="noopener noreferrer" className="v2-link break-all">
                      {fact.value}
                      <span className="sr-only"> {labels.newTab}</span>
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Wrap>
        {project.model ? (
          <Wrap className="mt-10 md:mt-14">
            <div data-reveal className="rounded-v2-panel bg-[#F3EEE3] p-3 sm:p-5">
              <VillaStage copy={villa3d} />
            </div>
          </Wrap>
        ) : (
          cover
        )}
      </section>

      {/* la vicenda in quattro passi: contesto, ostacolo, scelta, risultato */}
      <Section aria-labelledby="caso">
        <Wrap>
          <h2 id="caso" className="v2-label mb-4">
            {projectLabels.caso}
          </h2>
          <ol className="grid border-t border-agria-border md:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {project.caso.map((step, i) => (
              <li key={step.title} data-reveal style={stagger(i)} className="border-b border-agria-border py-6 md:odd:pr-8 lg:border-b-0 lg:pr-0">
                <h3 className="text-lg font-medium text-agria-graphite">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-agria-grey">{step.text}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </Section>

      <Section aria-labelledby="fatto">
        <Wrap className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            {/* sotto lg le stesse voci stanno già nella scheda in apertura */}
            <div className="mb-8 hidden lg:block">
              <Label className="mb-3">{projectLabels.services}</Label>
              <Tags items={project.tags} />
            </div>
            <p id="fatto" className="text-pretty text-v2-h3 text-agria-graphite sm:text-[1.75rem] sm:leading-[1.25]">
              {project.manifesto}
            </p>
          </div>
          <div>
            <h2 className="v2-label mb-4">{projectLabels.done}</h2>
            <StepsRow items={project.done} columns="sm:grid-cols-2" />
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="anteprima">
        <Wrap>
          <div data-reveal className="v2-panel p-4 pt-6 sm:p-8 lg:p-12">
            <SectionHead title={projectLabels.preview.title} text={projectLabels.preview.text} id="anteprima" />
            <ProjectTour project={{ domain: project.domain, panel: project.tour.panel, points: project.tour.points }} labels={projectLabels.tour} />
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="in-breve">
        <Wrap>
          <div data-reveal className="rounded-v2-panel bg-agria-ink p-5 pt-6 text-agria-white sm:p-10">
            <h2 id="in-breve" className="v2-label !text-agria-white/55">
              {projectLabels.facts}
            </h2>
            <dl className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
              {project.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end gap-2 border-t border-agria-white/15 pt-5">
                  <dt>
                    <span className="block text-base leading-snug text-agria-white/85">{fact.label}</span>
                    {fact.source && <span className="mt-2 block font-agria-mono text-xs uppercase tracking-[0.04em] text-agria-white/50">{fact.source}</span>}
                  </dt>
                  <dd className="text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-none tracking-[-0.02em] text-agria-green-bright">
                    <Rise>{fact.value}</Rise>
                  </dd>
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
