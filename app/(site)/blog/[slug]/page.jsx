import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AgriaImage from '@/components/agria/media/AgriaImage';
import PhotoCredit from '@/components/agria/media/PhotoCredit';
import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from '@/components/v2/Icon';
import Swipe from '@/components/v2/Swipe';
import { Arrow, Breadcrumbs, FormButton, Label, Section, TextLink, Title, Wrap, stagger, whole } from '@/components/v2/ui';
import { CtaFinal, FormDefaults, PostCard } from '@/components/v2/sections';
import Block, { blockText } from '@/components/v2/blog/Blocks';
import Byline, { author } from '@/components/v2/blog/Byline';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';
import { labels } from '@/content/v2/site';
import { OG_IMAGE, absoluteUrl, pageMetadata } from '@/lib/seo';
import { ogImagePath } from '@/lib/og';
import { blogPostingNode, breadcrumbNode, graph, personNode, webPageNode } from '@/lib/schema';
import { RICH_TEXT_AGRIA, isBlockquote, renderRichText, stripBlockquoteMarker } from '@/lib/richtext';

// Articolo nel modello v2 (Prompt 38: stessi articoli e stessi indirizzi, cambia
// solo la grafica). Solo gli articoli mantenuti: gli altri sono reindirizzati o
// 410 (middleware.js).
// Campi facoltativi del post:
// - description: meta description (altrimenti excerpt);
// - midLink: { text, label, href } rimando a servizio o settore a metà articolo;
// - updated: data dell'ultima revisione (dateModified e sitemap);
// - notice: [stringhe] avvertenza mostrata prima dell'immagine e del corpo;
// - answer: { text, label?, href? } la risposta in 40-60 parole, in apertura, con
//   il primo invito: un'ancora nella pagina (#…) oppure, senza href, il modulo;
// - form: { sector, goal } risposte già date nel modulo aperto da questa pagina;
// - faq: [{ q, a }] tre domande, in fondo al testo;
// - closing: { title, text } la richiesta concreta sopra il modulo finale;
// - sources: { checked: 'AAAA-MM-GG', items: [[nome, indirizzo], …] };
// - cover: copertina disegnata al posto della foto (components/v2/blog/PostCover);
// - sectors: slug dei settori, per il filtro dell'indice.
// Nel corpo, `paragraphs` può contenere anche blocchi: components/v2/blog/Blocks.
// date 'AAAA-MM-GG' lette in UTC: stesso giorno su qualunque macchina di build
const DATE = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
const LABELS = {
  toc: 'In questo articolo',
  related: 'Continuate a leggere',
  links: 'Approfondimenti',
  reading: (n) => `${n} min di lettura`,
  updated: 'Aggiornato il',
  answer: 'Risposta in 30 secondi',
  faq: 'Domande frequenti',
  sources: 'Fonti',
  checked: 'Controllate il',
};

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const formatDate = (value) => new Date(value).toLocaleDateString('it-IT', DATE);

// URL assoluto dell'immagine per Open Graph e JSON-LD: le foto della pipeline
// Unsplash (hotlinking) le ritaglia il CDN a 1200×630, le foto locali sono
// percorsi del sito.
function shareImage(src) {
  if (!src.startsWith('https://images.unsplash.com/')) return absoluteUrl(src);
  const url = new URL(src);
  Object.entries({ w: '1200', h: '630', fit: 'crop', q: '80', fm: 'jpg' }).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.toString();
}

export const dynamicParams = false;

export function generateStaticParams() {
  return KEPT_POSTS.map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const p = getPost(params.slug);
  if (!p) return {};
  return pageMetadata({
    // senza "| Agria System" (Prompt 31): Google taglia oltre i 60 caratteri e sul
    // blog nessuno ci cerca per nome; l'indice /blog e le altre pagine lo tengono
    title: p.seoTitle || p.title,
    description: p.description || p.excerpt,
    path: `/blog/${p.slug}`,
    type: 'article',
    publishedTime: p.date,
    modifiedTime: p.updated || p.date,
    ...(p.featuredImage ? { image: { url: shareImage(p.featuredImage), width: 1200, height: 630, alt: p.imageAlt || p.title } } : {}),
  });
}

// Rimando contestuale a metà articolo: una riga e un collegamento a servizio o
// settore. Non è una CTA commerciale.
function MidLink({ text, label, href }) {
  return (
    <aside className="v2-panel px-6 py-5">
      <p className="text-base text-agria-graphite">{text}</p>
      <TextLink href={href} className="mt-3">
        {label}
      </TextLink>
    </aside>
  );
}

function Paragraph({ text }) {
  if (isBlockquote(text)) {
    return (
      <blockquote className="border-l-2 border-agria-green-dark pl-5 text-xl italic leading-relaxed text-agria-graphite">
        {renderRichText(stripBlockquoteMarker(text), RICH_TEXT_AGRIA)}
      </blockquote>
    );
  }
  return <p className="text-[1.0625rem] leading-[1.75] text-agria-graphite/90">{renderRichText(text, RICH_TEXT_AGRIA)}</p>;
}

// Data, aggiornamento e minuti di lettura, accanto a chi firma
function Meta({ post }) {
  const changed = post.updated && post.updated !== post.date;
  return (
    <>
      <span>
        {changed && `${LABELS.updated} `}
        <time dateTime={changed ? post.updated : post.date}>{formatDate(changed ? post.updated : post.date)}</time>
      </span>
      {post.readingMinutes && <span>{LABELS.reading(post.readingMinutes)}</span>}
    </>
  );
}

// Apertura con la risposta subito in vista, accanto al titolo
function AnswerHero({ post, crumbs, path }) {
  const { text, label, href } = post.answer;
  const cta = `articolo-${post.slug}-risposta`.slice(0, 60);
  return (
    <section className="bg-agria-white pb-10 pt-[6.75rem] md:pt-[8.5rem]">
      <Wrap>
        <Breadcrumbs items={[...crumbs, { name: post.title, path }]} className="mb-8 lg:mb-10" align="start" />
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          <div>
            <Title as="h1" size="page" title={post.title} className="v2-enter text-balance max-sm:!text-[clamp(1.875rem,8.4vw,2.375rem)] lg:!text-[clamp(2.5rem,3.7vw,3.375rem)]" />
            <div style={stagger(1, 90)} className="v2-enter mt-6 lg:mt-8">
              <Byline>
                <Meta post={post} />
              </Byline>
            </div>
          </div>
          <div style={stagger(2, 90)} className="v2-enter flex flex-col justify-between gap-7 rounded-v2-panel bg-agria-ink p-5 text-agria-white sm:p-8">
            <div>
              <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-bright">{LABELS.answer}</p>
              <p className="mt-4 text-pretty text-lg leading-relaxed sm:text-[1.1875rem]">{renderRichText(text, { link: 'underline underline-offset-4', strong: 'font-semibold', em: 'italic' })}</p>
            </div>
            <div data-concierge-off="">
            {href ? (
              <a href={href} data-cta={cta} className="v2-btn v2-btn-primary w-full !whitespace-normal text-center sm:w-fit">
                {label}
                <Arrow />
              </a>
            ) : (
              <FormButton cta={cta} sector={post.form?.sector} goal={post.form?.goal} className="w-full sm:w-fit" />
            )}
            </div>
          </div>
        </div>
      </Wrap>
      {post.featuredImage && <Cover post={post} />}
    </section>
  );
}

function Cover({ post }) {
  return (
    <Wrap className="mt-10">
      <figure className="m-0">
        <div className="relative aspect-[16/9] overflow-hidden rounded-v2-panel bg-agria-offwhite sm:aspect-[21/9]">
          <AgriaImage src={post.featuredImage} alt={post.imageAlt || ''} fill priority={!post.answer} sizes="(min-width: 1320px) 1272px, 94vw" className="object-cover" />
        </div>
        <PhotoCredit as="figcaption" credit={post.imageCredit} className="mt-3 text-right" />
      </figure>
    </Wrap>
  );
}

export default async function Post(props) {
  const params = await props.params;
  const p = getPost(params.slug);
  if (!p || !KEPT_POSTS.includes(p.slug)) notFound();

  const related = (p.relatedSlugs || []).filter((slug) => KEPT_POSTS.includes(slug) && getPost(slug));
  const sections = p.body.filter((s) => typeof s !== 'string' && s.h2);
  const toc = [...sections.map((s) => s.h2), ...(p.faq?.length ? [LABELS.faq] : [])];
  const wordCount = [p.answer?.text, ...p.body.flatMap((s) => (typeof s === 'string' ? [s] : s.paragraphs)).map(blockText), ...(p.faq || []).flatMap((item) => [item.q, item.a])]
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const path = `/blog/${p.slug}`;
  const jsonLd = graph([
    webPageNode({ title: p.title, description: p.description || p.excerpt, path }),
    blogPostingNode({ post: p, image: p.featuredImage ? shareImage(p.featuredImage) : absoluteUrl(ogImagePath(path) || OG_IMAGE), wordCount, author }),
    personNode({ ...author, photo: author.photo.src }),
    breadcrumbNode([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: p.title, path },
    ]),
  ]);

  // rimando a metà articolo: dopo il blocco centrale del corpo
  const midAfter = Math.ceil(p.body.length / 2) - 1;
  const crumbs = [
    { name: labels.home, path: '/' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* quanto manca alla fine: solo dove il browser lo fa senza script */}
      <div aria-hidden="true" className="v2-reading pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-agria-green-dark" />
      {p.form && <FormDefaults sector={p.form.sector} goal={p.form.goal} />}
      {p.answer ? (
        <AnswerHero post={p} crumbs={crumbs} path={path} />
      ) : (
        <section className="bg-agria-white pb-10 pt-[7.25rem] md:pt-[10rem]">
          <Wrap narrow className="text-center">
            <Breadcrumbs items={[...crumbs, { name: p.title, path }]} className="mb-6" />
            <Title as="h1" size="h1" title={p.title} className="v2-enter mx-auto max-w-[15em] text-balance !text-[clamp(min(2.125rem,8.2vw),4vw,3.75rem)]" />
            <p style={stagger(1, 90)} className="v2-enter mx-auto mt-5 max-w-[46rem] text-pretty text-v2-sub text-agria-grey sm:mt-6">{whole(p.excerpt)}</p>
            <Byline className="mx-auto mt-7 w-fit">
              <Meta post={p} />
            </Byline>
          </Wrap>
          {p.featuredImage && <Cover post={p} />}
        </section>
      )}

      <Section className="!pt-4" aria-label={p.title}>
        <Wrap>
          {p.notice?.length > 0 && (
            <aside role="note" className="v2-panel mx-auto mb-10 flex max-w-[49.5em] flex-col gap-2 border-l-2 border-agria-green-dark px-6 py-5">
              {p.notice.map((text, i) => (
                <p key={i} className="text-base text-agria-graphite">
                  {renderRichText(text, RICH_TEXT_AGRIA)}
                </p>
              ))}
            </aside>
          )}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            {toc.length >= 2 ? (
              <nav aria-label={LABELS.toc} className="hidden lg:block">
                <div className="sticky top-32">
                  <Label>{LABELS.toc}</Label>
                  <ul className="mt-4 flex flex-col gap-3">
                    {toc.map((title) => (
                      <li key={title}>
                        <a href={`#${slugifyHeading(title)}`} className="v2-focus rounded-sm text-sm leading-snug text-agria-grey hover:text-agria-graphite">
                          <span>{whole(title)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            ) : (
              <div className="hidden lg:block" />
            )}

            {/* il testo resta entro 42 rem; gli strumenti usano tutta la colonna */}
            <article className="flex min-w-0 flex-col gap-10 [&>:not([data-section])]:max-w-[42.25rem]">
              {/* indice, sotto lg: chiuso, si apre al tocco */}
              {toc.length >= 2 && (
                <details className="v2-faq v2-panel px-4 lg:hidden">
                  <summary className="v2-focus flex min-h-[52px] items-center justify-between gap-4 rounded-sm font-medium text-agria-graphite">
                    {LABELS.toc}
                    <span aria-hidden="true" className="v2-faq-plus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-agria-white">
                      <Icon name="plus" size={16} />
                    </span>
                  </summary>
                  <ul className="border-t border-agria-border py-2">
                    {toc.map((title) => (
                      <li key={title}>
                        <a href={`#${slugifyHeading(title)}`} className="v2-focus flex min-h-[44px] items-center rounded-sm py-1.5 text-base leading-snug text-agria-grey">
                          <span>{whole(title)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              {p.body.map((section, i) => (
                <Fragment key={typeof section === 'string' ? i : section.h2}>
                  {typeof section === 'string' ? (
                    <Paragraph text={section} />
                  ) : (
                    <div id={slugifyHeading(section.h2)} data-section="" data-reveal className="flex scroll-mt-32 flex-col gap-4 [&>:not([data-wide])]:max-w-[42.25rem]">
                      <h2 className="text-v2-h3 text-agria-graphite">{whole(section.h2)}</h2>
                      {section.paragraphs.map((para, j) =>
                        typeof para === 'string' ? (
                          <Paragraph key={j} text={para} />
                        ) : (
                          <div key={j} {...(para.type === 'tool' ? { 'data-wide': '' } : {})} className="my-3">
                            <Block block={para} />
                          </div>
                        )
                      )}
                    </div>
                  )}
                  {i === midAfter && p.midLink && <MidLink {...p.midLink} />}
                </Fragment>
              ))}
              {p.faq?.length > 0 && (
                <div id={slugifyHeading(LABELS.faq)} data-section="" data-reveal className="flex max-w-[42.25rem] scroll-mt-32 flex-col">
                  <h2 className="text-v2-h3 text-agria-graphite">{LABELS.faq}</h2>
                  <div className="mt-4 divide-y divide-agria-border border-y border-agria-border">
                    {p.faq.map((item) => (
                      <div key={item.q} className="py-5">
                        <h3 className="text-lg font-medium leading-snug text-agria-graphite">{whole(item.q)}</h3>
                        <p className="mt-2 text-[1.0625rem] leading-[1.75] text-agria-graphite/90">{renderRichText(item.a, RICH_TEXT_AGRIA)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {p.sources?.items?.length > 0 && (
                <aside aria-label={LABELS.sources} className="v2-panel px-5 py-5 sm:px-6">
                  <Label>{LABELS.sources}</Label>
                  <ul className="mt-3 flex flex-col gap-1">
                    {p.sources.items.map(([name, href]) => (
                      <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer" className="v2-focus inline-flex min-h-[44px] items-center rounded-sm text-[0.9375rem] leading-snug text-agria-graphite underline decoration-agria-grey/40 underline-offset-4 hover:decoration-agria-green-dark sm:min-h-[36px]">
                          <span>
                            {name}
                            <span className="sr-only"> {labels.newTab}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-agria-grey">
                    {LABELS.checked} <time dateTime={p.sources.checked}>{formatDate(p.sources.checked)}</time>.
                  </p>
                </aside>
              )}
              {(p.relatedLinks || []).length > 0 && (
                <aside className="border-t border-agria-border pt-8">
                  <Label>{LABELS.links}</Label>
                  <ul className="mt-4 flex flex-col gap-3">
                    {p.relatedLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="v2-link">
                          {link.label} <span aria-hidden="true" className="v2-arrow">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </article>
          </div>
        </Wrap>
      </Section>

      {related.length > 0 && (
        <Section aria-labelledby="articolo-correlati">
          <Wrap>
            <Title title={LABELS.related} id="articolo-correlati" className="mb-6 sm:mb-8" />
            <Swipe label={LABELS.related} grid="sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {related.map((slug, i) => (
                <PostCard key={slug} post={getPost(slug)} i={i} />
              ))}
            </Swipe>
          </Wrap>
        </Section>
      )}

      <CtaFinal path={path} cta={p.answer ? `articolo-${p.slug}-fine`.slice(0, 60) : 'articolo-finale'} sector={p.form?.sector} goal={p.form?.goal} head={p.closing} />
    </>
  );
}
