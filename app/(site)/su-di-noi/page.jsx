import Image from 'next/image';
import JsonLd from '@/components/agria/seo/JsonLd';
import { IconBox, Section, Wrap, stagger } from '@/components/v2/ui';
import { CtaFinal, Faq, HeroButtons, PageHero, SectionHead, ServiceTile } from '@/components/v2/sections';
import { faq, founders, group, hero, meta, method, servicesTitle, updated } from '@/content/v2/about';
import { allServices } from '@/content/v2/services';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, personNode, webPageNode } from '@/lib/schema';

// Su di noi (Prompt 38, punti 4.2.15 e 7.6). Niente età e niente numero di
// persone. Foto in bianco e nero da public/images/team.
export const metadata = pageMetadata(meta);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Su di noi', path: meta.path },
];

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

export default function AboutPage() {
  const [lead, ...paragraphs] = hero.paragraphs;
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
        h1={hero.h1}
        wide
        h1Width="max-w-[17em]"
        sub={lead}
        className="!pb-10"
        after={
          <Wrap className="mt-10 md:mt-14">
            <div data-reveal className="overflow-hidden rounded-v2-panel bg-agria-offwhite">
              <Image src={group.src} alt={group.alt} width={group.width} height={group.height} priority sizes="(min-width: 1320px) 1272px, 94vw" className="v2-bw aspect-[4/3] w-full object-cover sm:aspect-[2/1]" />
            </div>
          </Wrap>
        }
      >
        <HeroButtons cta="su-di-noi" path={meta.path} />
      </PageHero>

      <Section className="!pt-0">
        <Wrap narrow>
          <div data-reveal className="grid gap-6 text-pretty text-[1.25rem] leading-relaxed text-agria-graphite sm:text-[1.5rem] sm:leading-[1.45] md:grid-cols-2 md:gap-10">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Wrap>
      </Section>

      <Section aria-labelledby="metodo">
        <Wrap>
          <SectionHead title={method.title} id="metodo" />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {method.items.map((item, i) => (
              <li key={item.title} data-reveal style={stagger(i)} className={`v2-tile !p-6 ${i === method.items.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}`}>
                <div className="flex items-start justify-between">
                  <IconBox name={item.icon} />
                  <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-8 text-xl font-medium leading-snug text-agria-graphite">{item.title}</h3>
                <p className="mt-2 max-w-[44rem] text-base leading-relaxed text-agria-grey">{item.text}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </Section>

      <Section aria-labelledby="fondatori">
        <Wrap>
          <SectionHead title={founders.title} id="fondatori" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {founders.people.map((person, i) => (
              <li key={person.id} id={person.id} data-reveal style={stagger(i)} className="scroll-mt-28 overflow-hidden rounded-v2-panel bg-agria-offwhite">
                {person.photo ? (
                  <Image src={person.photo.src} alt={person.name} width={person.photo.width} height={person.photo.height} sizes="(min-width: 1024px) 420px, (min-width: 640px) 46vw, 92vw" loading="lazy" className={`v2-bw aspect-[4/5] w-full object-cover ${person.photo.low ? 'object-bottom' : 'object-top'}`} />
                ) : (
                  <div aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center bg-agria-border text-[4rem] font-medium tracking-[-0.02em] text-agria-grey/60">
                    {initials(person.name)}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-medium text-agria-graphite">{person.name}</h3>
                  <p className="v2-label mt-2">{person.role}</p>
                  <p className="mt-4 text-base leading-relaxed text-agria-grey">{person.text}</p>
                  {person.linkedin && (
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="v2-link mt-4">
                      {founders.linkedin}
                      <span className="sr-only"> di {person.name} {labels.newTab}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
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
