import Image from 'next/image';
import Link from 'next/link';
import Icon from '../Icon';
import DemoLoader from './DemoLoader';
import { DemoSteps } from './AssistantDemo';
import { Arrow, ButtonLink, IconBox, Label, Section, TextLink, Title, Wrap, stagger } from '../ui';
import { ProjectCard, SectionHead, ServiceTile } from '../sections';
import * as home from '@/content/v2/home';
import { sectors, sectorPath, stripLabel } from '@/content/v2/sectors';
import { services, care } from '@/content/v2/services';
import { projects, labels as projectLabels } from '@/content/v2/projects';
import { testimonials, section as quotes } from '@/content/v2/testimonials';
import { row } from '@/content/v2/about';

// Sezioni della home (Prompt 38, punto 7.1), nell'ordine di app/(site)/page.jsx.

// Cornici disegnate: finestra del browser e telefono
function BrowserFrame({ children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-v2-card border border-agria-border bg-agria-white shadow-v2-pop ${className}`}>
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-agria-border px-3">
        <span className="h-2 w-2 rounded-full bg-agria-border" />
        <span className="h-2 w-2 rounded-full bg-agria-border" />
        <span className="h-2 w-2 rounded-full bg-agria-border" />
      </div>
      {children}
    </div>
  );
}

// Vetrina sotto l'apertura: schermate vere dei due progetti e quattro tessere
export function Showcase() {
  const { showcase } = home;
  const [mora] = projects;
  const desktop = mora.card.image;
  const POS = ['lg:left-[3%] lg:top-[14%]', 'lg:right-[4%] lg:top-[8%]', 'lg:left-[6%] lg:bottom-[12%]', 'lg:right-[20%] lg:bottom-[6%]'];
  return (
    <Wrap className="mt-10 md:mt-14">
      <div data-reveal className="v2-panel relative overflow-hidden px-4 pb-4 pt-6 sm:px-8 sm:pt-10 lg:px-16 lg:pb-0 lg:pt-14">
        <div className="relative mx-auto max-w-[920px]">
          <BrowserFrame>
            <Image src={desktop.src} alt={showcase.alt} width={desktop.width} height={desktop.height} sizes="(min-width: 1024px) 920px, 92vw" priority className="aspect-[16/10] w-full object-cover object-top" />
          </BrowserFrame>
          <div className="absolute -bottom-3 right-3 w-[24%] min-w-[84px] overflow-hidden rounded-[14px] border-[3px] border-agria-ink bg-agria-ink shadow-v2-pop sm:right-8 sm:rounded-[22px] sm:border-4 lg:-right-10 lg:bottom-8">
            <Image src="/progetti/ristorantino/mobile-menu.webp" alt="" width={780} height={1688} sizes="(min-width: 1024px) 220px, 24vw" loading="lazy" className="aspect-[390/780] w-full rounded-[10px] object-cover object-top sm:rounded-[17px]" />
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-2 lg:mt-0">
          {showcase.tiles.map((tile, i) => (
            <li
              key={tile}
              style={{ '--fd': `${6 + (i % 3)}s`, '--fs': `${-i * 1.3}s` }}
              className={`v2-float flex items-center gap-2.5 rounded-v2-tile border border-agria-border bg-agria-white p-3 text-sm font-medium leading-snug text-agria-graphite shadow-v2-pop lg:absolute lg:max-w-[230px] lg:py-3.5 ${POS[i]}`}
            >
              <span aria-hidden="true" className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-agria-green-bright/40 text-agria-green-dark">
                <Icon name="check" size={15} />
              </span>
              {tile}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex justify-center lg:absolute lg:bottom-6 lg:left-8 lg:mt-0">
          <ButtonLink href={showcase.cta.href} variant="dark" data-cta="home-vetrina">
            {showcase.cta.label}
          </ButtonLink>
        </div>
      </div>
    </Wrap>
  );
}

// Striscia dei settori
export function SectorStrip() {
  return (
    <section className="bg-agria-white pb-v2-sec" aria-label={stripLabel}>
      <Wrap>
        <div data-reveal className="flex flex-col gap-4 border-y border-agria-border py-5 lg:flex-row lg:items-center lg:justify-between">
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

export function HomeProjects() {
  return (
    <Section tone="white" className="!pt-0" aria-labelledby="home-progetti">
      <Wrap>
        <SectionHead label={home.projects.label} title={home.projects.title} id="home-progetti" />
        <div className="grid gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>
        <div className="mt-6">
          <TextLink href="/progetti">{projectLabels.all}</TextLink>
        </div>
      </Wrap>
    </Section>
  );
}

// Servizi: colonna di sinistra fissa mentre si scorre, griglia 2×3 a destra
export function HomeServices() {
  const copy = home.services;
  return (
    <Section tone="white" aria-labelledby="home-servizi">
      <Wrap className="grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-12">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead label={copy.label} title={copy.title} text={copy.text} id="home-servizi" className="!mb-6" />
          <ButtonLink href={copy.all.href} variant="secondary">
            {copy.all.label}
          </ButtonLink>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((service, i) => (
            <ServiceTile key={service.slug} service={service} i={i} />
          ))}
          <ServiceTile service={care} i={services.length} />
        </div>
      </Wrap>
    </Section>
  );
}

// Demo dell'assistente: pannello scuro, la demo si carica quando entra in vista
export function HomeDemo() {
  const { demo } = home;
  return (
    <Section tone="white" aria-labelledby="home-demo">
      <Wrap>
        <div className="grid gap-8 rounded-v2-panel bg-agria-ink p-5 text-agria-white sm:p-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12 lg:p-12">
          <div data-reveal className="min-w-0">
            <Label className="mb-3 !text-agria-white/55">{demo.label}</Label>
            <Title title={demo.title} id="home-demo" dark className="text-balance" />
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-agria-white/70">{demo.text}</p>
            <div className="mt-7 flex flex-col items-start gap-3">
              <a href={demo.real.href} target="_blank" rel="noopener noreferrer" className="v2-hover inline-flex items-center gap-1.5 rounded-sm font-medium text-agria-green-bright underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright">
                {demo.real.label} <Arrow />
                <span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
              <Link href={demo.service.href} className="v2-hover inline-flex items-center gap-1.5 rounded-sm text-agria-white/80 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright">
                {demo.service.label} <Arrow />
              </Link>
            </div>
          </div>
          <DemoLoader demo={demo}>
            <div aria-hidden="true" className="mb-4 flex gap-2 overflow-hidden pb-1">
              {demo.scenarios.map((item, i) => (
                <span key={item.key} className={`inline-flex min-h-[44px] shrink-0 items-center rounded-v2-btn px-4 text-[0.9375rem] font-medium ${i === 0 ? 'bg-agria-white text-agria-ink' : 'bg-agria-white/10 text-agria-white'}`}>
                  {item.tab}
                </span>
              ))}
            </div>
            <DemoSteps steps={demo.scenarios[0].steps} />
            <p className="mt-4 flex min-h-[44px] items-center text-sm text-agria-white/55">{demo.notice}</p>
          </DemoLoader>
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

export function HomeFit() {
  const { fit } = home;
  return (
    <Section tone="white" aria-labelledby="home-scelta">
      <Wrap>
        <SectionHead title={fit.title} id="home-scelta" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {fit.items.map((item, i) => (
            <li key={item} data-reveal style={stagger(i)} className="v2-tile flex min-h-[132px] flex-col justify-between gap-6 !p-5">
              <span className="font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-lg font-medium leading-snug text-agria-graphite">{item}</span>
            </li>
          ))}
        </ul>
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

// Chi c'è dietro: fila di foto in bianco e nero e tessera con il testo
export function HomeTeam() {
  const { team } = home;
  return (
    <Section tone="white" aria-labelledby="home-team">
      <Wrap>
        <SectionHead label={team.label} title={team.title} id="home-team" />
      </Wrap>
      <div data-reveal className="v2-noscroll mx-auto flex max-w-v2 snap-x gap-3 overflow-x-auto px-5 sm:px-6">
        {row.map((photo) => (
          <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(min-width: 1024px) 260px, 44vw" loading="lazy" className="v2-bw aspect-[2/3] w-[44vw] shrink-0 snap-start rounded-v2-card object-cover sm:w-[30vw] lg:w-[calc((100%-60px)/6)] lg:min-w-0 lg:shrink" />
        ))}
      </div>
      <Wrap className="mt-4">
        <div data-reveal className="v2-panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-[40rem] text-v2-h3 text-agria-graphite">{team.tile}</p>
          <ButtonLink href={team.cta.href} variant="dark" className="self-start sm:self-auto">
            {team.cta.label}
          </ButtonLink>
        </div>
      </Wrap>
    </Section>
  );
}

