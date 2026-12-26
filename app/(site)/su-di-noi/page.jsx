import Image from 'next/image';
import JsonLd from '@/components/agria/seo/JsonLd';
import Filari from '@/components/v2/Filari';
import BrandFilm from '@/components/v2/about/BrandFilm';
import Swipe from '@/components/v2/Swipe';
import ChapterNav from '@/components/v2/about/ChapterNav';
import { IconBox, Label, Rise, Section, Title, Wrap, stagger, whole } from '@/components/v2/ui';
import { CtaFinal, Faq, HeroButtons, PageHero, SectionHead, ServiceTile } from '@/components/v2/sections';
import { chapters, company, faq, film, founders, hero, meta, method, mission, servicesTitle, updated, vision } from '@/content/v2/about';
import { allServices } from '@/content/v2/services';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, personNode, webPageNode } from '@/lib/schema';

// Su di noi (struttura del 26/12/2026): apertura animata, poi i capitoli con
// l'indice a sinistra: azienda, missione, visione, principi, team. Niente età e
// niente numero di persone. Testi: content/v2/about.js.
export const metadata = pageMetadata(meta);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Su di noi', path: meta.path },
];

const INDEX = [
  ['azienda', chapters.company],
  ['missione', chapters.mission],
  ['visione', chapters.vision],
  ['principi', chapters.principles],
  ['team', chapters.team],
];

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

function Chapter({ id, label, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titolo`} className="scroll-mt-28">
      <div data-reveal>
        <Label className="!text-agria-green-dark">{label}</Label>
        <Title title={title} id={`${id}-titolo`} className="mt-4 max-w-[20em] text-balance" />
      </div>
      {children}
    </section>
  );
}

// Missione e visione: riquadro grande, il titolo è la frase da ricordare
function Statement({ id, label, title, text, tone }) {
  return (
    <section id={id} aria-labelledby={`${id}-titolo`} data-reveal className={`v2-scene ${tone} scroll-mt-28 rounded-v2-panel p-6 text-agria-white sm:p-12 lg:p-16`}>
      <Filari />
      <Label className="!text-agria-white/80">{label}</Label>
      <h2 id={`${id}-titolo`} className="mt-6 max-w-[16em] text-balance text-[clamp(1.75rem,7.4vw,2rem)] font-medium leading-[1.1] tracking-[-0.018em] sm:text-[2.75rem] lg:text-[3.25rem]">
        {title}
      </h2>
      <p className="mt-5 max-w-[42rem] sm:mt-7 text-pretty text-[1.0625rem] leading-relaxed text-agria-white/90 sm:text-xl sm:leading-relaxed">{whole(text)}</p>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageNode({ ...meta, type: 'AboutPage', about: true, extra: { dateModified: updated } }),
          breadcrumbNode(crumbs),
          faqNode(faq.items, meta.path),
          ...founders.people.map((person) => personNode({ id: person.id, name: person.name, role: person.role, photo: person.photo?.src, linkedin: person.linkedin })),
        ])}
      />
      <PageHero
        crumbs={crumbs}
        label={hero.label}
        h1={hero.h1}
        wide
        h1Width="max-w-[13em]"
        sub={hero.sub}
        className="!pb-10"
        after={
          <Wrap className="mt-10 md:mt-14">
            <BrandFilm film={film} />
          </Wrap>
        }
      >
        <HeroButtons cta="su-di-noi" path={meta.path} />
      </PageHero>

      <Section>
        <Wrap className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-20">
          <ChapterNav items={INDEX} label="Capitoli della pagina" />
          <div className="min-w-0 space-y-16 lg:space-y-24">
            <Chapter id="azienda" label={chapters.company} title={company.title}>
              <div data-reveal className="mt-6 grid gap-5 text-pretty text-[1.0625rem] leading-relaxed text-agria-grey sm:text-lg md:grid-cols-2 md:gap-10">
                {company.paragraphs.map((text) => (
                  <p key={text}>{whole(text)}</p>
                ))}
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-agria-border pt-8 lg:grid-cols-4">
                {company.facts.map((fact, i) => (
                  <div key={fact.label} data-reveal style={stagger(i)} className="flex flex-col">
                    <dt className="order-2 mt-2.5 text-[0.9375rem] leading-snug text-agria-grey">{fact.label}</dt>
                    <dd className="order-1 text-[2.75rem] font-medium leading-none tracking-[-0.03em] text-agria-graphite sm:text-[3.5rem]">
                      <Rise>{fact.value}</Rise>
                    </dd>
                  </div>
                ))}
              </dl>
            </Chapter>

            <Statement id="missione" label={chapters.mission} {...mission} tone="v2-tone-bosco" />
            <Statement id="visione" label={chapters.vision} {...vision} tone="v2-tone-notte" />

            <Chapter id="principi" label={chapters.principles} title={method.title}>
              <ol className="mt-8 border-t border-agria-border">
                {method.items.map((item, i) => (
                  <li key={item.title} data-reveal data-lit className="grid gap-x-8 gap-y-3 border-b border-agria-border py-6 sm:grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_1.25fr] md:items-start">
                    <span className="flex items-center gap-4 sm:pt-0.5">
                      <IconBox name={item.icon} className="!bg-agria-offwhite" />
                      <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                    </span>
                    <h3 className="text-xl font-medium leading-snug text-agria-graphite sm:pt-1.5">{item.title}</h3>
                    <p className="text-base leading-relaxed text-agria-grey sm:col-start-2 md:col-start-3 md:pt-1.5">{item.text}</p>
                  </li>
                ))}
              </ol>
            </Chapter>

            <Chapter id="team" label={chapters.team} title={founders.title}>
              <Swipe label={founders.title} item="w-[80%]" grid="sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 xl:grid-cols-3" className="mt-8">
                {founders.people.map((person, i) => (
                  <div key={person.id} id={person.id} data-reveal style={stagger(i)} className="scroll-mt-28">
                    {person.photo ? (
                      <div className="overflow-hidden rounded-v2-panel">
                        <Image src={person.photo.src} alt={person.name} width={person.photo.width} height={person.photo.height} sizes="(min-width: 1280px) 320px, (min-width: 640px) 46vw, 80vw" loading="lazy" className={`v2-bw v2-zoom aspect-[4/5] w-full object-cover ${person.photo.low ? 'object-bottom' : 'object-top'}`} />
                      </div>
                    ) : (
                      <div aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center rounded-v2-panel bg-agria-border text-[4rem] font-medium tracking-[-0.02em] text-agria-grey/60">
                        {initials(person.name)}
                      </div>
                    )}
                    <h3 className="mt-5 text-xl font-medium text-agria-graphite">{person.name}</h3>
                    <p className="mt-1 text-[0.9375rem] font-medium leading-snug text-agria-green-dark">{person.role}</p>
                    <p className="mt-3 text-base leading-relaxed text-agria-grey">{person.text}</p>
                    {person.linkedin && (
                      <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="v2-link mt-4">
                        {founders.linkedin}
                        <span className="sr-only"> di {person.name} {labels.newTab}</span>
                      </a>
                    )}
                  </div>
                ))}
              </Swipe>
            </Chapter>
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="cosa-facciamo">
        <Wrap>
          <SectionHead title={servicesTitle} id="cosa-facciamo" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service, i) => (
              <ServiceTile key={service.slug} service={service} i={i} />
            ))}
          </div>
        </Wrap>
      </Section>
      <Faq title={faq.title} items={faq.items} />
      <CtaFinal path={meta.path} cta="su-di-noi-finale" />
    </>
  );
}
