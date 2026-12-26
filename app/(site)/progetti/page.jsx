import JsonLd from '@/components/agria/seo/JsonLd';
import { Section, Wrap } from '@/components/v2/ui';
import { CtaFinal, HeroButtons, PageHero, ProjectCard } from '@/components/v2/sections';
import { index, labels as projectLabels, projects, projectPath } from '@/content/v2/projects';
import { labels } from '@/content/v2/site';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, itemListNode, webPageNode } from '@/lib/schema';

// Portfolio (Prompt 38, punti 4.2.12 e 7.5): le schede grandi dei progetti.
// Nessun testo conta i progetti.
const PATH = '/progetti';
const META = { ...index.meta, path: PATH };
export const metadata = pageMetadata(META);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Progetti', path: PATH },
];

export default function ProjectsIndex() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({
            ...META,
            type: 'CollectionPage',
            extra: {
              dateModified: index.updated,
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: projects.map((project, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(projectPath(project.slug)), name: project.name })),
              },
            },
          }),
          breadcrumbNode(crumbs),
          itemListNode(projects.map((project) => ({ name: project.name, path: projectPath(project.slug) })), index.meta.path || '/progetti'),
        ])}
      />
      <PageHero crumbs={crumbs} label={projectLabels.eyebrow} h1={index.title} wide h1Width="max-w-[17em]" sub={index.sub}>
        <HeroButtons cta="progetti" path={PATH} />
      </PageHero>
      <Section className="!pt-0" aria-label={projectLabels.explore}>
        <Wrap className="grid gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} priority={i === 0} heading="h2" />
          ))}
        </Wrap>
      </Section>
      <CtaFinal path={PATH} cta="progetti-finale" />
    </>
  );
}
