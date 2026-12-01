import PageHero from '@/components/agria/sections/PageHero';
import FinalCta from '@/components/agria/service/FinalCta';
import ProjectTour from '@/components/agria/progetti/ProjectTour';
import { Button, Container, Eyebrow, Heading, Section, Text } from '@/components/agria/ui';
import JsonLd from '@/components/agria/seo/JsonLd';
import { closing, hero, meta, projects, tourLabels } from '@/content/agria/progetti';
import { absoluteUrl, agriaPageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, projectNode, webPageNode } from '@/lib/schema';

// Pagina Progetti (Prompt 36, Parte C): apertura scura, i due progetti con il
// tour sulle schermate vere (sfondi alternati) e la chiusura scura. Testi in
// content/agria/progetti.js.
export const metadata = agriaPageMetadata(meta);

const pageUrl = absoluteUrl(meta.path);
const jsonLd = graph([
  webPageNode({
    ...meta,
    type: 'CollectionPage',
    extra: {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((project, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@id': `${pageUrl}#${project.key}` },
        })),
      },
    },
  }),
  breadcrumbNode([
    { name: 'Home', path: '/' },
    { name: 'Progetti', path: meta.path },
  ]),
  ...projects.map((project) =>
    projectNode({
      id: project.key,
      name: `Sito di ${project.name}`,
      description: project.summary,
      url: project.url,
      business: project.business,
      path: meta.path,
    }),
  ),
]);

export default function ProgettiPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} titleId="progetti-title" />

      {projects.map((project, index) => {
        const titleId = `progetto-${project.key}-title`;
        return (
          <Section key={project.key} id={project.key} background={index % 2 === 0 ? 'offwhite' : 'white'} aria-labelledby={titleId}>
            <Container>
              <div className="flex max-w-[64ch] flex-col gap-4">
                <Eyebrow>{project.label}</Eyebrow>
                <Heading level="h2" id={titleId}>
                  {project.name}
                </Heading>
                <Text size="lg" muted>
                  {project.summary}
                </Text>
              </div>
              <div className="mt-10 md:mt-12">
                <ProjectTour project={project} labels={tourLabels} />
              </div>
              <Button href={project.url} target="_blank" rel="noopener" variant="primary" className="mt-10">
                {tourLabels.visit}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">
                  {' '}
                  ({project.name}, {tourLabels.newTab})
                </span>
              </Button>
            </Container>
          </Section>
        );
      })}

      <FinalCta id="progetti-cta-titolo" sectionId="progetti-cta-finale" title={closing.title} text={closing.text} primary={closing.cta} />
    </>
  );
}
