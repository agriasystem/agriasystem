import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Icon';
import Filari from '../Filari';
import Scene from '../Scene';
import HeroScene from './HeroScene';
import ServiceExplorer from './ServiceExplorer';
import AssistantPlayground from './AssistantPlayground';
import { Arrow, ButtonLink, FormButton, IconBox, Label, Section, TextLink, Title, Wrap, stagger } from '../ui';
import { CheckList, SectionHead } from '../sections';
import * as home from '@/content/v2/home';
import { getSector, sectors, sectorPath, stripLabel } from '@/content/v2/sectors';
import { allServices, servicePath } from '@/content/v2/services';
import { menuExtras, subServicePath, subServicesOf } from '@/content/v2/subservices';
import { getProjectByKey, labels as projectLabels, projectPath } from '@/content/v2/projects';
import { testimonials, section as quotes } from '@/content/v2/testimonials';

// Sezioni della home (Prompt 38, punto 7.1), nell'ordine di app/(site)/page.jsx.

// Apertura: pannello scuro a tutta larghezza, testo a sinistra e scena animata a
// destra. Nessuna schermata di clienti.
export function HomeHero() {
  const { hero } = home;
  return (
    <section className="bg-agria-white p-2 pb-0 md:p-3 md:pb-0">
      <div className="v2-hero v2-scene v2-tone-notte rounded-v2-panel pb-10 pt-[6.5rem] md:pt-[8rem] lg:flex lg:min-h-[min(880px,calc(100svh-24px))] lg:items-center lg:pb-14">
        <Filari drift />
        <Wrap className="grid w-full items-center gap-12 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <div>
            <Title as="h1" size="h1" title={hero.h1} dark className="text-balance" />
            <p className="mt-6 max-w-[36rem] text-pretty text-v2-sub text-agria-white/85">{hero.sub}</p>
            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <FormButton cta="home-hero" size="lg" className="focus-visible:!ring-agria-green-bright focus-visible:!ring-offset-agria-ink" />
              <a href={hero.secondary.href.replace(/^\//, '')} data-cta="home-hero-assistente" className="v2-btn v2-btn-lg border border-white/35 text-agria-white hover:border-white/70 hover:bg-white/10 focus-visible:!ring-agria-green-bright focus-visible:!ring-offset-agria-ink">
                {hero.secondary.label}
              </a>
            </div>
          </div>
          <HeroScene scene={hero.scene} />
        </Wrap>
      </div>
    </section>
  );
}

// Striscia dei settori
export function SectorStrip() {
  return (
    <section className="bg-agria-white pb-v2-sec pt-3" aria-label={stripLabel}>
      <Wrap>
        <div data-reveal className="flex flex-col gap-4 border-b border-agria-border py-5 lg:flex-row lg:items-center lg:justify-between">
          <Label className="shrink-0">{stripLabel}</Label>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 lg:flex lg:gap-x-10">
            {sectors.map((sector) => (
              <li key={sector.slug}>
                <Link href={sectorPath(sector.slug)} className="v2-focus v2-hover inline-flex min-h-[44px] items-center gap-2.5 rounded-sm font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-graphite hover:text-agria-green-dark">
                  <span aria-hidden="true" className="text-agria-green-dark">
                    <Icon name={sector.icon} size={20} />
                  </span>
                  {sector.strip}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

// I quattro settori: scena con il percorso del cliente e titolo sul risultato
export function HomeWorlds() {
  const { worlds } = home;
  return (
    <Section tone="white" aria-labelledby="home-settori">
      <Wrap>
        <SectionHead label={worlds.label} title={worlds.title} text={worlds.text} id="home-settori" />
        <ul className="grid gap-x-4 gap-y-10 md:grid-cols-2 lg:gap-y-12">
          {worlds.items.map((item, i) => {
            const sector = getSector(item.slug);
            return (
              <li key={item.slug} data-reveal style={stagger(i % 2)} className="v2-hover relative flex flex-col">
                <Scene scene={item.scene} compact caption={false} className="min-h-[300px] sm:min-h-[340px]" />
                <Label className="mt-6">{sector.name}</Label>
                <h3 className="mt-3 text-v2-h3 text-agria-graphite">
                  <Link href={sectorPath(item.slug)} className="v2-focus rounded-sm after:absolute after:inset-0">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 max-w-[34rem] text-[1.0625rem] leading-relaxed text-agria-grey">{item.text}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 font-medium text-agria-green-dark">
                  {worlds.link} <Arrow />
                </p>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </Section>
  );
}

// Servizi: elenco che si apre e scena che cambia
export function HomeServices() {
  const copy = home.services;
  const items = allServices.map((service) => ({
    href: servicePath(service.slug),
    title: service.title,
    icon: service.icon,
    text: service.result,
    links: [...subServicesOf(service.slug).map((item) => ({ href: subServicePath(item), title: item.title })), ...(menuExtras[service.slug] || []).map(({ href, title }) => ({ href, title }))],
  }));
  return (
    <Section tone="white" aria-labelledby="home-servizi">
      <Wrap>
        <SectionHead label={copy.label} title={copy.title} text={copy.text} id="home-servizi" />
        <ServiceExplorer items={items} more={copy.more} scenes={allServices.map((service) => <Scene key={service.slug} scene={copy.scenes[service.slug]} className="min-h-[520px]" />)} />
        <ButtonLink href={copy.all.href} variant="secondary" className="mt-8">
          {copy.all.label}
        </ButtonLink>
      </Wrap>
    </Section>
  );
}

// Prova dell'assistente: pannello scuro, testo indicizzabile accanto alla chat
export function HomeDemo() {
  const { demo } = home;
  return (
    <Section tone="white" id="assistente" className="scroll-mt-20" aria-labelledby="home-demo">
      <Wrap>
        <div className="grid gap-8 rounded-v2-panel bg-agria-ink p-5 text-agria-white sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14 lg:p-12">
          <div data-reveal className="flex min-w-0 flex-col">
            <Label className="mb-3 !text-agria-white/65">{demo.label}</Label>
            <Title title={demo.title} id="home-demo" dark className="text-balance" />
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-agria-white/75">{demo.text}</p>
            <CheckList items={demo.points} dark className="mt-7" />
            <Link href={demo.service.href} className="v2-hover mt-8 inline-flex items-center gap-1.5 self-start rounded-sm font-medium text-agria-green-bright underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright">
              {demo.service.label} <Arrow />
            </Link>
            <p className="mt-8 text-sm leading-relaxed text-agria-white/65 lg:mt-auto lg:pt-8">{demo.notice}</p>
          </div>
          <AssistantPlayground demo={demo} />
        </div>
      </Wrap>
    </Section>
  );
}

// Schema delle integrazioni: al centro l'azienda, sei nodi collegati
const LINES = [16.6, 50, 83.4];
export function HomeConnect() {
  const { connect } = home;
  const left = connect.nodes.slice(0, 3);
  const right = connect.nodes.slice(3);
  const Node = ({ node, i }) => (
    <li data-reveal style={stagger(i, 80)} className="v2-tile flex gap-3 !bg-agria-white !p-4">
      <IconBox name={node.icon} className="shrink-0 !bg-agria-offwhite" />
      <span>
        <span className="block text-base font-medium leading-snug text-agria-graphite">{node.title}</span>
        <span className="mt-0.5 block text-sm leading-snug text-agria-grey">{node.text}</span>
      </span>
    </li>
  );
  return (
    <Section tone="white" aria-labelledby="home-integrazioni">
      <Wrap>
        <div className="v2-panel p-5 sm:p-8 lg:p-12">
          <SectionHead label={connect.label} title={connect.title} text={connect.text} id="home-integrazioni" center />
          <div data-view className="relative" role="img" aria-label={connect.alt}>
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
              {LINES.flatMap((y, i) => [
                <path key={`l${y}`} d={`M50 50 C 42 50, 40 ${y}, 33 ${y}`} pathLength="1" className="v2-draw" style={{ '--rd': `${i * 120}ms` }} fill="none" stroke="#4F8F57" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />,
                <path key={`r${y}`} d={`M50 50 C 58 50, 60 ${y}, 67 ${y}`} pathLength="1" className="v2-draw" style={{ '--rd': `${i * 120 + 360}ms` }} fill="none" stroke="#4F8F57" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />,
              ])}
            </svg>
            <div aria-hidden="true" className="relative grid gap-3 lg:grid-cols-[1fr_0.9fr_1fr] lg:items-stretch lg:gap-0">
              <ul className="order-2 grid gap-3 sm:grid-cols-3 lg:order-1 lg:grid-cols-1">
                {left.map((node, i) => (
                  <Node key={node.title} node={node} i={i} />
                ))}
              </ul>
              <div className="order-1 flex items-center justify-center lg:order-2">
                <div className="flex flex-col items-center gap-3 rounded-v2-panel bg-agria-ink px-8 py-7 text-center text-agria-white shadow-v2-pop">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-v2-tile bg-agria-green-bright text-agria-ink">
                    <Icon name="layers" size={22} />
                  </span>
                  <span className="text-lg font-medium">{connect.center}</span>
                </div>
              </div>
              <ul className="order-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {right.map((node, i) => (
                  <Node key={node.title} node={node} i={i + 3} />
                ))}
              </ul>
            </div>
          </div>
          <div data-reveal className="mt-8 flex flex-col items-center gap-3 text-center">
            <p className="text-base text-agria-graphite">{connect.note}</p>
            <TextLink href={connect.link.href}>{connect.link.label}</TextLink>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

export function HomeMethod() {
  const { method } = home;
  return (
    <Section tone="white" aria-labelledby="home-metodo">
      <Wrap>
        <SectionHead label={method.label} title={method.title} id="home-metodo" />
        <ol className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {method.items.map((item, i) => (
            <li key={item.title} data-reveal style={stagger(i)} className="border-t border-agria-graphite pt-5">
              <span className="flex items-center justify-between text-agria-green-dark">
                <span className="font-agria-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="mt-10 text-v2-h3 text-agria-graphite">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-agria-grey">{item.text}</p>
            </li>
          ))}
        </ol>
        <TextLink href={method.link.href} className="mt-8">
          {method.link.label}
        </TextLink>
      </Wrap>
    </Section>
  );
}

// Progetti: schede di testo con le cifre vere e la fonte, senza schermate. Il
// racconto completo, con le immagini, sta nella pagina del progetto.
export function HomeProjects() {
  const copy = home.projects;
  return (
    <Section tone="white" aria-labelledby="home-progetti">
      <Wrap>
        <SectionHead label={copy.label} title={copy.title} text={copy.text} id="home-progetti" />
        <ul className="grid gap-4 lg:grid-cols-2">
          {copy.items.map((item, i) => {
            const project = getProjectByKey(item.key);
            return (
              <li key={item.key} data-reveal style={stagger(i)} className="v2-panel v2-hover relative flex flex-col p-6 sm:p-10">
                <Label>{project.label}</Label>
                <h3 className="mt-5 text-pretty text-[1.5rem] font-medium leading-[1.2] tracking-[-0.012em] text-agria-graphite sm:text-[1.75rem]">
                  <Link href={projectPath(project.slug)} className="v2-focus rounded-sm after:absolute after:inset-0 after:rounded-v2-panel">
                    {project.card.title}
                  </Link>
                </h3>
                <p className="mt-4 text-base leading-relaxed text-agria-grey">{project.card.text}</p>
                <dl className="mt-8 grid gap-x-4 gap-y-5 border-t border-agria-border pt-6 sm:grid-cols-3">
                  {project.facts.map((fact) => (
                    <div key={fact.label} className="flex flex-col">
                      <dt className="order-2 mt-2 text-sm leading-snug text-agria-graphite">{fact.label}</dt>
                      <dd className="order-1 text-[2.25rem] font-medium leading-none tracking-[-0.02em] text-agria-graphite">{fact.value}</dd>
                      {fact.source && <dd className="order-3 mt-1.5 text-xs leading-snug text-agria-grey">{fact.source}</dd>}
                    </div>
                  ))}
                </dl>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-8 font-medium text-agria-green-dark">
                  {copy.link} <Arrow />
                </p>
              </li>
            );
          })}
        </ul>
        <TextLink href="/progetti" className="mt-6">
          {projectLabels.all}
        </TextLink>
      </Wrap>
    </Section>
  );
}

// Citazioni: nessuna sezione finché l'elenco è vuoto; una sola è un blocco
// singolo, più di una scorrono in fila (senza script).
export function HomeQuotes() {
  if (!testimonials.length) return null;
  const single = testimonials.length === 1;
  return (
    <Section tone="white" aria-labelledby="home-citazioni">
      <Wrap>
        <SectionHead label={quotes.label} title={quotes.title} id="home-citazioni" />
        <ul className={single ? '' : 'v2-noscroll -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:-mx-6 sm:px-6'}>
          {testimonials.map((item) => (
            <li key={item.name} className={single ? '' : 'w-[86%] shrink-0 snap-start sm:w-[46%] lg:w-[32%]'}>
              <figure className="v2-card flex h-full flex-col justify-between gap-8">
                <blockquote className={`text-agria-graphite ${single ? 'text-v2-h3' : 'text-lg leading-relaxed'}`}>{item.quote}</blockquote>
                <figcaption className="text-sm text-agria-grey">
                  <span className="block font-medium text-agria-graphite">{item.name}</span>
                  {item.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Wrap>
    </Section>
  );
}

// Su di noi: foto della sede e testo in un solo pannello
export function HomeTeam() {
  const { team } = home;
  return (
    <Section tone="white" aria-labelledby="home-team">
      <Wrap>
        <div data-reveal className="v2-panel grid gap-7 p-3 sm:p-4 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <Image src={team.photo.src} alt={team.photo.alt} width={team.photo.width} height={team.photo.height} sizes="(min-width: 1024px) 720px, 92vw" loading="lazy" className="aspect-[3/2] w-full rounded-v2-card object-cover" />
          <div className="flex flex-col justify-center px-3 pb-5 sm:px-5 lg:py-8 lg:pl-0 lg:pr-8">
            <Label className="mb-3">{team.label}</Label>
            <Title title={team.title} id="home-team" className="text-balance" />
            <p className="mt-5 text-lg leading-relaxed text-agria-grey">{team.tile}</p>
            <ButtonLink href={team.cta.href} variant="dark" className="mt-7 self-start">
              {team.cta.label}
            </ButtonLink>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
