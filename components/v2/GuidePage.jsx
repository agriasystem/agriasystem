import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from './Icon';
import { Section, TextLink, Wrap, cx, stagger, whole } from './ui';
import { BenefitsPanel, CtaFinal, DirectAnswer, Faq, HeroButtons, PageHero, ProjectCard, SectionHead, StepsRow } from './sections';
import { getGuide, guidePath, labels as guideLabels } from '@/content/v2/guides';
import { projects } from '@/content/v2/projects';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

// Pagina guida (/integrazioni, /costi-e-tempi, /progetti-complessi): risposta diretta, confronto voce
// per voce, passi, domande. Il confronto è una vera tabella: da telefono ogni
// riga diventa una scheda, con il nome della colonna sopra ogni testo.
// Testi: content/v2/guides.js.
export const guideMetadata = (slug) => pageMetadata({ ...getGuide(slug).meta, path: guidePath(slug) });

export default function GuidePage({ slug }) {
  const guide = getGuide(slug);
  const path = guidePath(slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: guide.crumb, path },
  ];
  const { table } = guide;
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...guide.meta, path, extra: { dateModified: guide.updated } }), breadcrumbNode(crumbs), faqNode(guide.faq, path)])} />
      <PageHero crumbs={crumbs} label={guide.hero.label} h1={guide.hero.h1} sub={guide.hero.sub} wide h1Width="max-w-[15em]">
        <HeroButtons cta={guide.key} path={path} />
      </PageHero>
      <DirectAnswer {...guide.answer} split />
      <Section aria-labelledby="confronto">
        <Wrap>
          <SectionHead title={table.title} text={table.text} id="confronto" />
          <table className="block w-full text-left lg:table lg:border-collapse">
            <caption className="sr-only">{whole([].concat(table.title).join(' '))}</caption>
            <thead className="sr-only lg:not-sr-only lg:table-header-group">
              <tr className="border-b border-agria-graphite">
                <th scope="col" className="w-[24%] pb-4 pr-6">
                  <span className="sr-only">Voce</span>
                </th>
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="v2-label pb-4 pr-8 font-normal">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block space-y-3 lg:table-row-group lg:space-y-0">
              {table.rows.map((row, i) => (
                <tr key={row.name} data-reveal style={stagger(i % 3)} className="v2-panel block p-5 sm:p-7 lg:table-row lg:rounded-none lg:border-b lg:border-agria-border lg:bg-transparent lg:p-0 lg:align-top">
                  <th scope="row" className="block text-left font-normal lg:table-cell lg:py-7 lg:pr-6">
                    <span className="flex items-start gap-3.5 lg:flex-col lg:gap-4">
                      <span aria-hidden="true" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile bg-agria-white text-agria-green-dark lg:bg-agria-offwhite">
                        <Icon name={row.icon} size={22} />
                      </span>
                      <span>
                        <span className="block text-xl font-medium leading-snug text-agria-graphite">{whole(row.name)}</span>
                        <span className="mt-0.5 block text-[0.9375rem] leading-snug text-agria-grey">{row.line}</span>
                        {row.from && (
                          <>
                            <span className="mt-3 block text-[1.625rem] font-medium leading-none tracking-[-0.015em] text-agria-green-dark">{row.from}</span>
                            <span className="mt-2 block text-[0.9375rem] leading-snug text-agria-graphite">{whole(row.fromNote)}</span>
                          </>
                        )}
                      </span>
                    </span>
                  </th>
                  {row.cells.map((cell, c) => (
                    <td key={table.columns[c]} className={cx('block pt-4 text-base leading-relaxed text-agria-graphite lg:table-cell lg:py-7', c < row.cells.length - 1 && 'lg:pr-8')}>
                      <span aria-hidden="true" className="v2-label mb-1 block lg:hidden">
                        {table.columns[c]}
                      </span>
                      {whole(cell)}
                      {c === row.cells.length - 1 && row.href && (
                        <span className="mt-3 block">
                          <TextLink href={row.href.href}>{row.href.label}</TextLink>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Wrap>
      </Section>
      <Section aria-labelledby="passi">
        <Wrap>
          <SectionHead title={guide.steps.title} id="passi" />
          <StepsRow items={guide.steps.steps} />
          <BenefitsPanel title={guide.box.title} items={guide.box.items} />
        </Wrap>
      </Section>
      {guide.projects && (
        <Section aria-labelledby="progetti" className="!pt-0">
          <Wrap>
            <SectionHead title={guideLabels.projects} text={guideLabels.projectsText} id="progetti" />
            <div className="grid gap-4">
              {projects.map((project, i) => (
                <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} />
              ))}
            </div>
          </Wrap>
        </Section>
      )}
      <Faq items={guide.faq} />
      <CtaFinal path={path} cta={`${guide.key}-finale`} />
    </>
  );
}
