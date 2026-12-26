import { Fragment } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AgriaImage from '@/components/agria/media/AgriaImage';
import PhotoCredit from '@/components/agria/media/PhotoCredit';
import JsonLd from '@/components/agria/seo/JsonLd';
import Icon from '@/components/v2/Icon';
import Swipe from '@/components/v2/Swipe';
import { Breadcrumbs, Label, Section, TextLink, Title, Wrap, stagger, whole } from '@/components/v2/ui';
import { CtaFinal, PostCard } from '@/components/v2/sections';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';
import { labels } from '@/content/v2/site';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { blogPostingNode, breadcrumbNode, graph, webPageNode } from '@/lib/schema';
import { RICH_TEXT_AGRIA, isBlockquote, renderRichText, stripBlockquoteMarker } from '@/lib/richtext';

// Articolo nel modello v2 (Prompt 38: stessi articoli e stessi indirizzi, cambia
// solo la grafica). Solo gli articoli mantenuti: gli altri sono reindirizzati o
// 410 (middleware.js).
// Campi facoltativi del post:
// - description: meta description (altrimenti excerpt);
// - midLink: { text, label, href } rimando a servizio o settore a metà articolo;
// - updated: data dell'ultima revisione (dateModified e sitemap);
// - notice: [stringhe] avvertenza mostrata prima dell'immagine e del corpo.
// date 'AAAA-MM-GG' lette in UTC: stesso giorno su qualunque macchina di build
const DATE = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
const LABELS = {
  toc: 'In questo articolo',
  related: 'Continuate a leggere',
  links: 'Approfondimenti',
  reading: (n) => `${n} min di lettura`,
  updated: 'Aggiornato il',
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

export default async function Post(props) {
  const params = await props.params;
  const p = getPost(params.slug);
  if (!p || !KEPT_POSTS.includes(p.slug)) notFound();

  const related = (p.relatedSlugs || []).filter((slug) => KEPT_POSTS.includes(slug) && getPost(slug));
  const sections = p.body.filter((s) => typeof s !== 'string' && s.h2);
  const wordCount = p.body
    .flatMap((s) => (typeof s === 'string' ? [s] : s.paragraphs))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const path = `/blog/${p.slug}`;
  const jsonLd = graph([
    webPageNode({ title: p.title, description: p.description || p.excerpt, path }),
    blogPostingNode({ post: p, image: p.featuredImage ? shareImage(p.featuredImage) : undefined, wordCount }),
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
      <section className="bg-agria-white pb-10 pt-[7.25rem] md:pt-[10rem]">
        <Wrap narrow className="text-center">
          <Breadcrumbs items={[...crumbs, { name: p.title, path }]} className="mb-6" />
          <Title as="h1" size="h1" title={p.title} className="v2-enter mx-auto max-w-[15em] text-balance !text-[clamp(min(2.125rem,8.2vw),4vw,3.75rem)]" />
          <p style={stagger(1, 90)} className="v2-enter mx-auto mt-5 max-w-[46rem] text-pretty text-v2-sub text-agria-grey sm:mt-6">{whole(p.excerpt)}</p>
          <p className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-grey">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            {p.updated && p.updated !== p.date && (
              <span>
                {LABELS.updated} <time dateTime={p.updated}>{formatDate(p.updated)}</time>
              </span>
            )}
            {p.readingMinutes && <span>{LABELS.reading(p.readingMinutes)}</span>}
          </p>
        </Wrap>
        {p.featuredImage && (
          <Wrap className="mt-10">
            <figure className="m-0">
              <div className="relative aspect-[16/9] overflow-hidden rounded-v2-panel bg-agria-offwhite sm:aspect-[21/9]">
                <AgriaImage src={p.featuredImage} alt={p.imageAlt || ''} fill priority sizes="(min-width: 1320px) 1272px, 94vw" className="object-cover" />
              </div>
              <PhotoCredit as="figcaption" credit={p.imageCredit} className="mt-3 text-right" />
            </figure>
          </Wrap>
        )}
      </section>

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
            {sections.length >= 2 ? (
              <nav aria-label={LABELS.toc} className="hidden lg:block">
                <div className="sticky top-32">
                  <Label>{LABELS.toc}</Label>
                  <ul className="mt-4 flex flex-col gap-3">
                    {sections.map((s) => (
                      <li key={s.h2}>
                        <a href={`#${slugifyHeading(s.h2)}`} className="v2-focus rounded-sm text-sm leading-snug text-agria-grey hover:text-agria-graphite">
                          <span>{whole(s.h2)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            ) : (
              <div className="hidden lg:block" />
            )}

            <article className="flex min-w-0 max-w-[42.25em] flex-col gap-10">
              {/* indice, sotto lg: chiuso, si apre al tocco */}
              {sections.length >= 2 && (
                <details className="v2-faq v2-panel px-4 lg:hidden">
                  <summary className="v2-focus flex min-h-[52px] items-center justify-between gap-4 rounded-sm font-medium text-agria-graphite">
                    {LABELS.toc}
                    <span aria-hidden="true" className="v2-faq-plus inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-agria-white">
                      <Icon name="plus" size={16} />
                    </span>
                  </summary>
                  <ul className="border-t border-agria-border py-2">
                    {sections.map((s) => (
                      <li key={s.h2}>
                        <a href={`#${slugifyHeading(s.h2)}`} className="v2-focus flex min-h-[44px] items-center rounded-sm py-1.5 text-base leading-snug text-agria-grey">
                          <span>{whole(s.h2)}</span>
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
                    <div id={slugifyHeading(section.h2)} data-reveal className="flex scroll-mt-32 flex-col gap-4">
                      <h2 className="text-v2-h3 text-agria-graphite">{whole(section.h2)}</h2>
                      {section.paragraphs.map((para, j) => (
                        <Paragraph key={j} text={para} />
                      ))}
                    </div>
                  )}
                  {i === midAfter && p.midLink && <MidLink {...p.midLink} />}
                </Fragment>
              ))}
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

      <CtaFinal path={path} cta="articolo-finale" />
    </>
  );
}
