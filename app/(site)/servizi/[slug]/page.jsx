import { notFound } from 'next/navigation';
import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from '@/components/v2/Icon';
import Swipe from '@/components/v2/Swipe';
import { IconBox, Label, Rise, Section, Tags, TextLink, Wrap, ready, stagger, whole } from '@/components/v2/ui';
import { BenefitsPanel, CheckList, CtaFinal, DirectAnswer, Faq, FormDefaults, ProjectCard, SectionHead, StepsRow } from '@/components/v2/sections';
import { allServices, care, common, getService, index, servicePath } from '@/content/v2/services';
import { getProjectByKey, labels as projectLabels } from '@/content/v2/projects';
import { Feature, Problem, SplitHero } from '@/components/v2/Illustrated';
import { illustrations } from '@/content/v2/illustrations';
import LinkGrid from '@/components/v2/SubServices';
import { menuExtras, subServicePath, subServicesOf } from '@/content/v2/subservices';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

// Pagina di un servizio (Prompt 38, punti 4.2.11 e 7.3): un solo modello per i
// cinque servizi e per Agria Care. Testi: content/v2/services.js; le promesse
// soggette a verifica stanno in content/v2/terms.js.
export const dynamicParams = false;
export const generateStaticParams = () => allServices.map((service) => ({ slug: service.slug }));

const AUDIENCE = 'Strutture ricettive, cantine, frantoi e ristoranti';

export async function generateMetadata(props) {
  const params = await props.params;
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({ ...service.meta, path: servicePath(service.slug) });
}

function Facts({ project }) {
  return (
    <dl className="mt-4 grid gap-3 sm:grid-cols-3">
      {project.facts.map((fact) => (
        <div key={fact.label} data-reveal className="v2-tile !bg-agria-white">
          <dt className="sr-only">{fact.label}</dt>
          <dd>
            <span className="block text-[2rem] font-medium leading-none tracking-[-0.02em] text-agria-graphite">
              <Rise>{fact.value}</Rise>
            </span>
            <span className="mt-2 block text-sm leading-snug text-agria-graphite">{fact.label}</span>
            {fact.source && <span className="mt-2 block font-agria-mono text-xs uppercase tracking-[0.04em] text-agria-grey">{fact.source}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CarePage({ service, path, crumbs }) {
  const faq = service.faq.filter(ready);
  const scenes = illustrations[service.slug];
  return (
    <>
      <SplitHero crumbs={crumbs} label={service.label} h1={service.hero.h1} sub={service.hero.sub} scene={scenes.hero} cta="care" path={path} goal={service.goal} />
      <DirectAnswer {...service.answer} split />
      <Problem title={service.economics.title} text={service.economics.text} scene={scenes.problem} />
      <Section aria-labelledby="care-piani">
        <Wrap>
          <SectionHead title={service.plans.title} id="care-piani" />
          <ul className="grid gap-3 md:grid-cols-2">
            {service.plans.items.map((plan, i) => (
              <li key={plan.name} data-reveal data-lit style={stagger(i)} className="v2-panel flex flex-col p-5 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <IconBox name={plan.icon} />
                  <Tags items={plan.levels} />
                </div>
                <h3 className="mt-6 text-v2-h3 text-agria-graphite sm:mt-8">{plan.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-agria-grey">{plan.text}</p>
                <p className={`mt-auto pt-6 text-sm font-medium ${plan.required ? 'text-agria-graphite' : 'text-agria-green-dark'}`}>{plan.duty}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </Section>
      <Section aria-labelledby="care-tutti">
        <Wrap className="grid gap-4 lg:grid-cols-2">
          <div data-reveal className="rounded-v2-panel bg-agria-ink p-6 sm:p-10">
            <h2 id="care-tutti" className="text-v2-h3 text-agria-white">
              {service.all.title}
            </h2>
            <CheckList items={service.all.items.filter(ready)} dark className="mt-6" />
          </div>
          <div data-reveal className="v2-panel p-6 sm:p-10">
            <h2 className="text-v2-h3 text-agria-graphite">{service.how.title}</h2>
            <ol className="mt-6 space-y-5">
              {service.how.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="mt-1 font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-lg font-medium leading-snug text-agria-graphite">{step.title}</span>
                    <span className="mt-1 block text-base text-agria-grey">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </Section>
      <Feature {...scenes.feature} />
      <Faq title={common.faqTitle} items={faq} />
    </>
  );
}

export default async function ServicePage(props) {
  const params = await props.params;
  const service = getService(params.slug);
  if (!service) notFound();
  const path = servicePath(service.slug);
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: index.servicesLabel.charAt(0) + index.servicesLabel.slice(1).toLowerCase(), path: '/servizi' },
    { name: service.title, path },
  ];
  const faq = service.faq.filter(ready);
  const project = service.project ? getProjectByKey(service.project) : null;
  const isCare = service.key === care.key;
  const subs = [
    ...subServicesOf(service.slug).map((item) => ({ href: subServicePath(item), title: item.title, line: item.line, icon: item.icon })),
    ...(menuExtras[service.slug] || []),
  ];
  const scenes = illustrations[service.slug];
  const levels = service.levels ? service.levels.items.filter(ready) : [];

  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({ ...service.meta, path, extra: { dateModified: service.updated } }),
          breadcrumbNode(crumbs),
          serviceNode({ name: service.title, description: service.answer.a, path, serviceType: service.title, audience: AUDIENCE }),
          faq.length ? faqNode(faq, path) : null,
        ])}
      />
      <FormDefaults goal={service.goal} />
      {isCare ? (
        <CarePage service={service} path={path} crumbs={crumbs} />
      ) : (
        <>
          <SplitHero crumbs={crumbs} label={service.label} h1={service.hero.h1} sub={service.hero.sub} scene={scenes.hero} cta={service.key} path={path} goal={service.goal} link={service.heroLink} />
          <DirectAnswer {...service.answer} split />

          {service.glossary && (
            <Section aria-labelledby="in-parole-semplici">
              <Wrap>
                <SectionHead title={service.glossary.title} text={service.glossary.text} id="in-parole-semplici" />
                <Swipe label={service.glossary.title.join(' ')} grid="sm:grid-cols-1 lg:grid-cols-3">
                  {service.glossary.items.map((item, i) => (
                    <div key={item.term} data-reveal style={stagger(i)} className="v2-panel flex flex-col p-5 sm:p-8">
                      <h3 className="text-[2.25rem] font-medium leading-none tracking-[-0.02em] text-agria-graphite">{item.term}</h3>
                      <p className="mt-2 text-sm text-agria-grey" lang="en">
                        {item.full}
                      </p>
                      <p className="mt-5 text-lg font-medium leading-snug text-agria-graphite">{item.plain}</p>
                      <p className="mt-2 text-base leading-relaxed text-agria-grey">{item.text}</p>
                      <p className="mt-auto pt-6">
                        <span className="flex items-start gap-2.5 rounded-v2-tile bg-agria-white p-3.5 text-[0.9375rem] leading-snug text-agria-graphite">
                          <span aria-hidden="true" className="mt-0.5 text-agria-green-dark">
                            <Icon name={item.icon} size={18} />
                          </span>
                          {item.example}
                        </span>
                      </p>
                    </div>
                  ))}
                </Swipe>
              </Wrap>
            </Section>
          )}

          {subs.length > 0 && (
            <Section aria-labelledby="che-cosa-vi-serve">
              <Wrap>
                <SectionHead title={common.subsTitle} id="che-cosa-vi-serve" />
                <LinkGrid items={subs} className={subs.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} />
              </Wrap>
            </Section>
          )}

          <Problem title={service.economics.title} text={service.economics.text} scene={scenes.problem}>
              <Swipe label={common.audienceLabel} item="w-[78%]" grid="sm:grid-cols-2 lg:grid-cols-4">
                {service.audience.map((item, i) => (
                  <div key={item.sector} data-reveal style={stagger(i)} className="v2-tile !p-5">
                    <Label as="h3" className="!text-agria-green-dark">
                      {item.sector}
                    </Label>
                    <p className="mt-3 text-base leading-relaxed text-agria-graphite sm:mt-4">{whole(item.text)}</p>
                  </div>
                ))}
              </Swipe>
          </Problem>

          <Section aria-labelledby="come-funziona">
            <Wrap>
              <SectionHead title={service.flow.title} id="come-funziona" />
              <StepsRow items={service.flow.steps} />
              <BenefitsPanel {...service.benefits} />
            </Wrap>
          </Section>

          <Feature {...scenes.feature} />

          {levels.length > 0 && (
            <Section aria-labelledby="livelli">
              <Wrap>
                <SectionHead title={service.levels.title} id="livelli" />
                <ol className={`grid gap-3 ${levels.length === 4 ? 'md:grid-cols-2' : levels.length > 1 ? 'md:grid-cols-3' : ''}`}>
                  {levels.map((level, i) => (
                    <li key={level.label} data-reveal style={stagger(i)} className="v2-panel relative flex flex-col overflow-hidden p-5 sm:p-7">
                      <span aria-hidden="true" className="v2-thread absolute inset-x-0 top-0 h-[2px] bg-agria-green-dark" />
                      <div className="flex items-center justify-between gap-3">
                        <Label>{level.label}</Label>
                        <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <h3 className="mt-5 text-xl font-medium leading-snug text-agria-graphite sm:mt-8">{whole(level.title)}</h3>
                      {level.text && <p className="mt-3 text-base leading-relaxed text-agria-grey">{whole(level.text)}</p>}
                      {level.includes?.length > 0 && <CheckList items={level.includes} className="mt-5" />}
                      {level.note && <p className="mt-auto pt-6 text-sm leading-snug text-agria-grey">{level.note}</p>}
                    </li>
                  ))}
                </ol>
                {service.levels.note && (
                  <p data-reveal className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-v2-tile border border-agria-border px-5 py-4 text-base text-agria-graphite">
                    {service.levels.noteLabel && <Label as="span">{service.levels.noteLabel}</Label>}
                    {service.levels.note}
                  </p>
                )}
                {service.levels.extras && (
                  <p data-reveal className="mt-4 text-sm leading-relaxed text-agria-grey">
                    <span className="font-medium text-agria-graphite">{service.levels.extras.label}:</span> {service.levels.extras.items.join(', ')}.
                  </p>
                )}
              </Wrap>
            </Section>
          )}

          {service.workOn && (
            <Section aria-labelledby="su-cosa">
              <Wrap>
                <SectionHead title={service.workOn.title} id="su-cosa" />
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {service.workOn.items.map((item, i) => (
                    <li key={item.title} data-reveal data-lit style={stagger(i % 3)} className="v2-tile flex gap-4 !p-4 sm:block sm:!p-5">
                      <IconBox name={item.icon} />
                      <div className="min-w-0">
                        <h3 className="text-lg font-medium leading-snug text-agria-graphite sm:mt-6">{whole(item.title)}</h3>
                        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-agria-grey sm:mt-2">{whole(item.text)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Wrap>
            </Section>
          )}

          {service.measure && (
            <Section aria-labelledby="come-misuriamo">
              <Wrap>
                <div data-reveal className="v2-panel grid gap-4 p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                  <h2 id="come-misuriamo" className="text-v2-h3 text-agria-graphite lg:text-v2-h2">
                    {service.measure.title}
                  </h2>
                  <p className="max-w-[62rem] text-pretty text-[1.0625rem] leading-relaxed text-agria-graphite sm:text-lg">{service.measure.text}</p>
                </div>
              </Wrap>
            </Section>
          )}

          {service.cases && (
            <Section aria-labelledby="casi">
              <Wrap>
                <SectionHead title={service.cases.title} id="casi" />
                <Swipe label={common.casesLabel} grid="sm:grid-cols-1 md:grid-cols-3">
                  {service.cases.items.map((item, i) => (
                    <div key={item.title} data-reveal style={stagger(i)} className="v2-card flex flex-col !p-5 sm:!p-6">
                      <h3 className="text-xl font-medium leading-snug text-agria-graphite">{item.title}</h3>
                      <p className="mt-3 text-base leading-relaxed text-agria-grey">{item.text}</p>
                      {item.link && (
                        <TextLink href={item.link.href} className="mt-auto pt-5">
                          {item.link.label}
                        </TextLink>
                      )}
                    </div>
                  ))}
                </Swipe>
              </Wrap>
            </Section>
          )}

          {(service.addons?.items?.length > 0 || service.box) && (
            <Section aria-labelledby="aggiunte">
              <Wrap className={`grid gap-4 ${service.box ? 'lg:grid-cols-2' : ''}`}>
                {service.addons?.items?.length > 0 && (
                  <div data-reveal className="v2-panel p-6 sm:p-10">
                    <h2 id="aggiunte" className="text-v2-h3 text-agria-graphite">
                      {common.addonsTitle}
                    </h2>
                    <CheckList items={service.addons.items} className="mt-6" />
                  </div>
                )}
                {service.box && (
                  <div data-reveal className="rounded-v2-panel bg-agria-ink p-6 sm:p-10">
                    <h2 className="text-v2-h3 text-agria-white">{service.box.title}</h2>
                    <CheckList items={service.box.items} dark className="mt-6" />
                  </div>
                )}
              </Wrap>
            </Section>
          )}

          <Section aria-labelledby="come-lavoriamo">
            <Wrap>
              <SectionHead title={common.process.title} id="come-lavoriamo" />
              <StepsRow items={common.process.steps} />
              <div data-reveal className="mt-8 grid gap-5 rounded-v2-panel border border-agria-border p-5 sm:mt-4 sm:gap-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
                <h3 className="text-v2-h3 text-agria-graphite">{common.facts.title}</h3>
                <div>
                  <CheckList items={common.facts.items} className="sm:columns-2 sm:gap-8 [&>li]:break-inside-avoid" />
                  {service.training && (
                    <p className="mt-6 flex flex-wrap items-center gap-3 border-t border-agria-border pt-5 text-base text-agria-graphite">
                      <Label as="span">{common.trainingLabel}</Label>
                      {service.training}
                    </p>
                  )}
                </div>
              </div>
            </Wrap>
          </Section>

          <Section aria-labelledby="care">
            <Wrap>
              <div data-reveal className="flex flex-col gap-6 rounded-v2-panel bg-agria-ink p-6 text-agria-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                <div className="max-w-[52rem]">
                  <Label id="care" className="!text-agria-green-bright">
                    {service.care.label}
                  </Label>
                  <p className="mt-4 text-lg leading-relaxed text-agria-white/85 sm:text-xl">{service.care.text}</p>
                </div>
                <a href={servicePath(care.slug)} className="v2-btn v2-btn-primary shrink-0 self-start lg:self-auto">
                  {common.careLink}
                  <span aria-hidden="true" className="v2-arrow">→</span>
                </a>
              </div>
            </Wrap>
          </Section>

          {project && (
            <Section aria-labelledby="progetto">
              <Wrap>
                <SectionHead label={projectLabels.eyebrow} title={service.projectNote?.title || common.projectTitle} text={service.projectNote?.text} id="progetto">
                  {service.projectNote?.link && (
                    <TextLink href={service.projectNote.link.href} external className="mt-4">
                      {service.projectNote.link.label}
                    </TextLink>
                  )}
                </SectionHead>
                <ProjectCard project={project} />
                {service.projectNote?.showFacts && <Facts project={project} />}
              </Wrap>
            </Section>
          )}

          <Faq title={common.faqTitle} items={faq} />
        </>
      )}
      <CtaFinal path={path} cta={`${service.key}-finale`} goal={service.goal} />
    </>
  );
}
