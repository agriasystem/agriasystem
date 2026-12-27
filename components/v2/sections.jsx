import Image from 'next/image';
import Link from 'next/link';
import Icon from './Icon';
import PostCover from './blog/PostCover';
import LazyForm from './form/LazyForm';
import Swipe from './Swipe';
import AgriaImage from '@/components/agria/media/AgriaImage';
import { Arrow, Breadcrumbs, ButtonLink, FormButton, IconBox, Label, Section, StepNumber, Tags, TextLink, Title, WhatsAppButton, Wrap, cx, stagger, whole } from './ui';
import { labels } from '@/content/v2/site';
import { finalCta } from '@/content/v2/contact';
import { labels as projectLabels, projectPath } from '@/content/v2/projects';
import { servicePath } from '@/content/v2/services';
import { getPost } from '@/lib/data';
import { KEPT_POSTS } from '@/content/blog/kept';

// Sezioni condivise dai modelli di pagina v2 (Prompt 38, punto 4.2). Tutte
// componenti server; i testi arrivano dai file dati di content/v2.

// Valori del modulo per la pagina (settore e obiettivo): li leggono il
// pannello laterale e la scheda della CTA finale.
export function FormDefaults({ sector, goal }) {
  if (!sector && !goal) return null;
  return <span hidden data-form-defaults="" data-sector={sector || undefined} data-goal={goal || undefined} />;
}

// Titoli di apertura molto lunghi: sul telefono un gradino in meno, così restano
// entro quattro righe
export const longTitle = (title) => [].concat(title).join(' ').length > 58 && 'max-sm:!text-[clamp(1.6875rem,7.7vw,2.0625rem)]';

// Apertura di pagina: briciole, etichetta, H1 (testo, elemento LCP), sottotitolo
// e bottoni. Lo spazio in alto tiene conto della navbar fissa.
// h1Width: larghezza massima del titolo (home: H1 più lungo, righe più larghe)
export function PageHero({ crumbs, label, h1, sub, children, after, wide = false, h1Width = 'max-w-[13.75em]', className = '' }) {
  return (
    <section className={cx('bg-agria-white pb-v2-sec pt-[7.25rem] md:pt-[10rem]', className)}>
      <Wrap narrow={!wide} className="text-center">
        {crumbs && <Breadcrumbs items={crumbs} className="mb-6" />}
        {label && <Label className="mb-4">{label}</Label>}
        <Title as="h1" size="h1" title={h1} className={cx('v2-enter mx-auto text-balance', h1Width, longTitle(h1))} />
        {sub && (
          <p className="v2-enter mx-auto mt-5 max-w-[46rem] text-pretty text-v2-sub text-agria-grey sm:mt-6" style={stagger(1, 90)}>
            {whole(sub)}
          </p>
        )}
        {children && (
          <div className="v2-enter mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center" style={stagger(2, 90)}>
            {children}
          </div>
        )}
      </Wrap>
      {after}
    </section>
  );
}

export function HeroButtons({ cta, path, sector, goal, link }) {
  return (
    <>
      <FormButton cta={`${cta}-hero`} size="lg" sector={sector} goal={goal} />
      {link ? (
        <ButtonLink href={link.href} variant="secondary" size="lg" arrow={false} external={/^https?:/.test(link.href)} data-cta={`${cta}-hero-assistente`}>
          {link.label}
        </ButtonLink>
      ) : (
        <WhatsAppButton cta={`${cta}-hero`} path={path} size="lg" />
      )}
    </>
  );
}

// Risposta diretta (AEO): domanda in H2, risposta di 40-60 parole.
// split: da desktop due colonne, domanda a sinistra e risposta a destra
// (pagine servizio).
export function DirectAnswer({ q, a, tone = 'white', split = false }) {
  return (
    <Section tone={tone}>
      <Wrap narrow={!split}>
        <div data-reveal className={cx('v2-panel p-6 sm:p-10', split && 'grid gap-4 lg:grid-cols-[1fr_1.6fr] lg:gap-16')}>
          <h2 className={cx('text-agria-graphite', split ? 'text-v2-h3 text-balance lg:text-v2-h2' : 'text-v2-h3')}>{whole(q)}</h2>
          <p className={cx('max-w-[62rem] text-pretty text-[1.125rem] leading-relaxed text-agria-graphite sm:text-[1.25rem]', !split && 'mt-4')}>{whole(a)}</p>
        </div>
      </Wrap>
    </Section>
  );
}

// Intestazione di sezione: etichetta, titolo in due toni, testo
export function SectionHead({ label, title, text, center = false, className = '', id, children }) {
  return (
    <div data-reveal className={cx('mb-8 max-w-[52rem] md:mb-12', center && 'mx-auto text-center', className)}>
      {label && <Label className="mb-3">{label}</Label>}
      <Title title={title} id={id} className="text-balance" />
      {text && <p className="mt-4 text-pretty text-[1.0625rem] leading-relaxed text-agria-grey sm:text-lg">{whole(text)}</p>}
      {children}
    </div>
  );
}

// Domande frequenti: <details>, la prima aperta. items: [{ q, a, link? }]
// Ogni domanda sul costo rimanda alla pagina che spiega da che cosa dipende,
// senza riscrivere il collegamento in ogni file dati. Fanno eccezione Agria
// Care e i messaggi di WhatsApp, che quella pagina non tratta.
const COST = { label: 'Da che cosa dipendono costo e tempi', href: '/costi-e-tempi' };
const linkOf = (item) => item.link || (/^Quanto costa (?!Agria Care)/.test(item.q) ? COST : null);

export function Faq({ title = labels.faq, items, tone = 'white', id = 'faq' }) {
  if (!items?.length) return null;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <Wrap className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div data-reveal>
          <Title title={title} id={id} className="text-balance" />
        </div>
        <div data-reveal className="divide-y divide-agria-border border-y border-agria-border">
          {items.map((item, i) => (
            <details key={item.q} className="v2-faq group" open={i === 0}>
              <summary className="v2-focus flex min-h-[60px] items-center justify-between gap-6 rounded-sm py-4">
                <h3 className="text-[1.0625rem] font-medium leading-snug text-agria-graphite sm:text-lg">{whole(item.q)}</h3>
                <span aria-hidden="true" className="v2-faq-plus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-agria-offwhite text-agria-graphite">
                  <Icon name="plus" size={16} />
                </span>
              </summary>
              <div className="pb-5 pr-10 text-base leading-relaxed text-agria-grey">
                <p>{whole(item.a)}</p>
                {linkOf(item) && (
                  <TextLink href={linkOf(item).href} className="mt-3">
                    {linkOf(item).label}
                  </TextLink>
                )}
              </div>
            </details>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

// CTA finale a due schede: modulo (si carica quando entra in vista) e WhatsApp
export function CtaFinal({ path, cta = 'cta-finale', sector, goal, head }) {
  return (
    <Section tone="white" id="parliamone" aria-label={finalCta.form.title}>
      {head && (
        <Wrap className="mb-7 sm:mb-9">
          <div data-reveal>
            <Title title={head.title} className="max-w-[18em] text-balance" />
            <p className="mt-4 max-w-[40rem] text-pretty text-lg leading-relaxed text-agria-grey">{whole(head.text)}</p>
          </div>
        </Wrap>
      )}
      <Wrap className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div data-reveal className="v2-panel p-2.5 sm:p-4">
          <LazyForm cta={cta} sector={sector} goal={goal}>
            <div className="flex h-full min-h-[inherit] flex-col justify-between p-4 sm:p-6">
              <div>
                <Title title={finalCta.form.title} />
                <p className="mt-4 max-w-[34rem] text-lg text-agria-grey">{finalCta.form.text}</p>
              </div>
              <div className="mt-8">
                <FormButton cta={cta} size="lg" sector={sector} goal={goal} className="w-full !px-3 sm:w-auto sm:!px-6" />
              </div>
            </div>
          </LazyForm>
        </div>
        <div data-reveal data-lit style={stagger(1)} className="v2-hover flex flex-col justify-between rounded-v2-panel bg-agria-ink p-6 text-agria-white sm:p-10">
          <div>
            <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-v2-tile bg-agria-white/10 text-agria-green-bright">
              <Icon name="message" size={22} />
            </span>
            <h2 className="mt-5 text-v2-h3 text-agria-white sm:mt-6">{finalCta.whatsapp.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-agria-white/70">{finalCta.whatsapp.text}</p>
            <ol className="mt-6 space-y-4 border-t border-agria-white/15 pt-6 sm:mt-8">
              {finalCta.whatsapp.steps.map((step, i) => (
                <li key={step} className="flex gap-4 text-base leading-snug text-agria-white/85">
                  <span aria-hidden="true" className="mt-0.5 font-agria-mono text-xs text-agria-green-bright">{String(i + 1).padStart(2, '0')}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-8">
            <WhatsAppButton cta={cta} path={path} variant="primary" arrow>
              {finalCta.whatsapp.button}
            </WhatsAppButton>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

// Scheda grande di un progetto: pannello con testo a sinistra e schermata a destra
export function ProjectCard({ project, flip = false, priority = false, heading: Heading = 'h3' }) {
  const href = projectPath(project.slug);
  return (
    <article data-reveal className="v2-panel v2-hover relative grid gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
      <div className={cx('flex flex-col', flip && 'lg:order-2')}>
        <Label>{project.label}</Label>
        <Heading className="mt-4 text-v2-h3 text-agria-graphite sm:text-[1.75rem] sm:leading-[1.2]">
          <Link href={href} className="v2-focus rounded-sm after:absolute after:inset-0 after:rounded-v2-panel">
            {whole(project.card.title)}
          </Link>
        </Heading>
        <p className="mt-4 text-base leading-relaxed text-agria-grey">{project.card.text}</p>
        <Tags items={project.tags} className="mt-5" />
        <p className="mt-auto inline-flex items-center gap-1.5 pt-8 font-medium text-agria-green-dark">
          {projectLabels.cardLink} <Arrow />
        </p>
      </div>
      <div className="overflow-hidden rounded-v2-card border border-agria-border bg-agria-white">
        <Image
          src={project.card.image.src}
          alt={project.card.image.alt}
          width={project.card.image.width}
          height={project.card.image.height}
          sizes="(min-width: 1024px) 600px, 92vw"
          priority={priority}
          className="v2-zoom aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    </article>
  );
}

// Tessera di un servizio: icona, titolo, riga di risultato. Sul telefono è una
// riga compatta, da sm in su una tessera.
export function ServiceTile({ service, text, i = 0, heading: Heading = 'h3' }) {
  return (
    <div data-reveal data-lit style={stagger(i)} className="grid">
      <Link href={servicePath(service.slug)} className="v2-tile v2-focus v2-hover group flex items-center gap-4 !p-4 hover:bg-agria-border/70 sm:min-h-[190px] sm:flex-col sm:items-stretch sm:gap-0 sm:!p-6">
        <IconBox name={service.icon} className="!h-11 !w-11 sm:!h-10 sm:!w-10" />
        <span className="min-w-0 flex-1 sm:mt-auto sm:flex-none sm:pt-8">
          <Heading className="text-lg font-medium leading-snug text-agria-graphite sm:text-xl">{whole(service.title)}</Heading>
          <span className="mt-1 flex items-end justify-between gap-4 sm:mt-2">
            <span className="text-[0.9375rem] leading-snug text-agria-grey">{whole(text || service.result)}</span>
            <span aria-hidden="true" className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-v2-btn bg-agria-green-bright text-agria-ink shadow-v2-btn sm:inline-flex">
              <Arrow />
            </span>
          </span>
        </span>
        <span className="shrink-0 text-agria-green-dark sm:hidden">
          <Arrow />
        </span>
      </Link>
    </div>
  );
}

// Passi numerati: [{ title, text }]. Sul telefono un elenco lungo un filo che si
// riempie mentre si legge; da sm in su tessere affiancate. after(item): riga in
// fondo al passo (facoltativa). columns: classi della griglia da sm in su.
export function StepsRow({ items, className = '', after, columns }) {
  const grid = columns || cx('sm:grid-cols-2', { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }[items.length] || 'lg:grid-cols-5');
  return (
    <ol data-view className={cx('v2-rail grid gap-y-7 sm:gap-3', grid, className)}>
      {items.map((item, i) => (
        <li key={item.title} data-reveal style={stagger(i)} className="relative z-[1] flex min-h-[36px] flex-col overflow-hidden pl-14 sm:rounded-v2-tile sm:bg-agria-offwhite sm:p-5">
          <span aria-hidden="true" className="v2-thread absolute inset-x-0 top-0 hidden h-[2px] bg-agria-green-dark sm:block" />
          <StepNumber i={i} />
          <h3 className="pt-1 text-lg font-medium leading-snug text-agria-graphite sm:mt-6 sm:pt-0">{whole(item.title)}</h3>
          <p className="mt-1.5 text-base leading-relaxed text-agria-grey sm:mt-2 sm:text-[0.9375rem]">{whole(item.text)}</p>
          {after?.(item)}
        </li>
      ))}
    </ol>
  );
}

// Vantaggi: pannello scuro con titolo a sinistra ed elenco a destra
export function BenefitsPanel({ title, items, className = 'mt-9 sm:mt-3' }) {
  return (
    <div data-reveal className={cx('grid gap-6 rounded-v2-panel bg-agria-ink p-6 sm:p-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16', className)}>
      <Title size="h3" title={title} dark className="text-balance" />
      <CheckList items={items} dark className="grid gap-x-10 gap-y-4 !space-y-0 sm:grid-cols-2" />
    </div>
  );
}

// Elenco con il segno di spunta
export function CheckList({ items, className = '', dark = false }) {
  return (
    <ul className={cx('space-y-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-snug">
          <span aria-hidden="true" className={cx('mt-0.5 shrink-0', dark ? 'text-agria-green-bright' : 'text-agria-green-dark')}>
            <Icon name="check" size={18} />
          </span>
          <span className={dark ? 'text-agria-white/85' : 'text-agria-graphite'}>{whole(item)}</span>
        </li>
      ))}
    </ul>
  );
}

const DATE = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
export const formatDate = (value) => new Date(value).toLocaleDateString('it-IT', DATE);

// compact: sul telefono una riga con la foto quadrata a sinistra (elenco del blog)
export function PostCard({ post, i = 0, heading: Heading = 'h3', compact = false }) {
  return (
    <article data-reveal style={stagger(i)} className={cx('v2-hover relative overflow-hidden rounded-v2-card border border-agria-border bg-agria-white', compact ? 'grid grid-cols-[112px_1fr] sm:flex sm:flex-col' : 'flex flex-col')}>
      {!post.featuredImage && post.cover && <PostCover cover={post.cover} small={compact} className={compact ? 'h-full sm:aspect-[16/10] sm:h-auto' : 'aspect-[16/10]'} />}
      {post.featuredImage && (
        <div className={cx('overflow-hidden bg-agria-offwhite', compact && 'relative sm:static')}>
          <AgriaImage
            src={post.featuredImage}
            alt=""
            width={800}
            height={500}
            sizes={compact ? '(min-width: 1024px) 420px, (min-width: 640px) 46vw, 240px' : '(min-width: 1024px) 420px, (min-width: 640px) 46vw, 84vw'}
            className={cx('v2-zoom w-full object-cover', compact ? 'absolute inset-0 h-full sm:static sm:aspect-[16/10] sm:h-auto' : 'aspect-[16/10]')}
          />
        </div>
      )}
      <div className={cx('flex flex-1 flex-col', compact ? 'p-4 sm:p-5' : 'p-5')}>
        <p className="v2-label flex flex-wrap gap-x-3 !tracking-[0.04em]">
          <span className="text-agria-green-dark">{post.category}</span>
          <time dateTime={post.updated || post.date} className="whitespace-nowrap">
            {formatDate(post.updated || post.date)}
          </time>
        </p>
        <Heading className={cx('font-medium leading-snug text-agria-graphite', compact ? 'mt-2 text-[1.0625rem] sm:mt-3 sm:text-lg' : 'mt-3 text-lg')}>
          <Link href={`/blog/${post.slug}`} className="v2-focus rounded-sm after:absolute after:inset-0">
            {whole(post.title)}
          </Link>
        </Heading>
        <p className={cx('mt-auto items-center gap-1.5 pt-5 text-sm font-medium text-agria-green-dark', compact ? 'hidden sm:inline-flex' : 'inline-flex')}>
          Leggete l&apos;articolo <Arrow />
        </p>
      </div>
    </article>
  );
}

// Approfondimenti: articoli del blog collegati alla pagina (slug)
export function Insights({ slugs, title = labels.insights, tone = 'white' }) {
  const posts = (slugs || []).filter((slug) => KEPT_POSTS.includes(slug)).map(getPost).filter(Boolean);
  if (!posts.length) return null;
  return (
    <Section tone={tone} aria-labelledby="approfondimenti">
      <Wrap>
        <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 sm:mb-8">
          <Title title={title} id="approfondimenti" />
          <TextLink href="/blog">{labels.allPosts}</TextLink>
        </div>
        <Swipe label={title} grid="sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} i={i} />
          ))}
        </Swipe>
      </Wrap>
    </Section>
  );
}
