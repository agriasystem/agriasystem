import Link from 'next/link';
import JsonLd from '@/components/agria/seo/JsonLd';
import AgriaImage from '@/components/agria/media/AgriaImage';
import BlogFilter from '@/components/v2/blog/BlogFilter';
import PostCover from '@/components/v2/blog/PostCover';
import { Arrow, Section, Title, Wrap, whole } from '@/components/v2/ui';
import { CtaFinal, PageHero, PostCard, formatDate } from '@/components/v2/sections';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, itemListNode, webPageNode } from '@/lib/schema';

// Indice degli articoli: uno in evidenza (campo `featured` del post, altrimenti
// il più recente), poi tutti gli altri con il filtro per settore.
const PAGE = {
  title: 'Blog: guide su siti, e-commerce e AI | Agria System',
  description:
    'Guide brevi e strumenti gratuiti su siti, prenotazioni dirette, e-commerce e automazioni per hotel, ristoranti, cantine e frantoi, con le fonti di ogni dato.',
  path: '/blog',
};
const HERO = {
  title: ['Risposte pratiche', 'per chi ospita, cucina e produce'],
  sub: 'Partiamo dalle domande che fate a Google e rispondiamo in poche righe, con le fonti e un esempio da rifare con i vostri numeri.',
};
const COPY = { filter: 'Filtrate gli articoli per settore', all: 'Tutti gli articoli', open: 'Leggete l\'articolo' };

export const metadata = pageMetadata(PAGE);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Blog', path: PAGE.path },
];

const day = (post) => new Date(post.updated || post.date);
const posts = KEPT_POSTS.map((slug) => getPost(slug))
  .filter(Boolean)
  .sort((a, b) => day(b) - day(a) || new Date(b.date) - new Date(a.date));
const featured = posts.find((post) => post.featured) || posts[0];
const others = posts.filter((post) => post !== featured);
// nomi brevi, solo per i settori che hanno almeno un articolo tra le schede
const NAMES = { 'strutture-ricettive': 'Hotel e agriturismi', ristorazione: 'Ristoranti', cantine: 'Cantine', frantoi: 'Frantoi' };
const options = Object.entries(NAMES)
  .filter(([slug]) => others.some((post) => post.sectors?.includes(slug)))
  .map(([value, name]) => ({ value, name }));

function Featured({ post }) {
  return (
    <article data-reveal className="v2-hover relative grid overflow-hidden rounded-v2-panel border border-agria-border bg-agria-white lg:grid-cols-[1.1fr_1fr]">
      {post.featuredImage ? (
        <div className="overflow-hidden bg-agria-offwhite">
          <AgriaImage src={post.featuredImage} alt="" width={1200} height={750} priority sizes="(min-width: 1024px) 660px, 94vw" className="v2-zoom h-full w-full object-cover" />
        </div>
      ) : (
        <PostCover cover={post.cover} large className="min-h-[250px] sm:min-h-[340px]" />
      )}
      <div className="flex flex-col justify-between p-5 sm:p-9">
        <div>
          <p className="v2-label flex flex-wrap gap-x-3 !tracking-[0.04em]">
            <span className="text-agria-green-dark">{typeof post.featured === 'string' ? post.featured : post.category}</span>
            <time dateTime={post.updated || post.date}>{formatDate(post.updated || post.date)}</time>
          </p>
          <h2 className="mt-4 text-balance text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.018em] text-agria-graphite">
            <Link href={`/blog/${post.slug}`} className="v2-focus rounded-sm after:absolute after:inset-0">
              {whole(post.title)}
            </Link>
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-agria-grey">{whole(post.excerpt)}</p>
        </div>
        <p className="mt-7 inline-flex items-center gap-1.5 font-medium text-agria-green-dark">
          {COPY.open} <Arrow />
        </p>
      </div>
    </article>
  );
}

export default function Blog() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...PAGE, type: 'CollectionPage' }), breadcrumbNode(crumbs), itemListNode(posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })), PAGE.path)])} />
      <PageHero crumbs={crumbs} h1={HERO.title} sub={HERO.sub} />
      <Section className="!pt-0" aria-label={featured.title}>
        <Wrap>
          <Featured post={featured} />
        </Wrap>
      </Section>
      <Section aria-labelledby="articoli">
        <Wrap>
          <Title title={COPY.all} id="articoli" className="mb-6 sm:mb-8" />
          <BlogFilter
            label={COPY.filter}
            options={options}
            items={others.map((post, i) => ({ key: post.slug, sectors: post.sectors || [], node: <PostCard post={post} i={i % 3} compact={i > 0} /> }))}
          />
        </Wrap>
      </Section>
      <CtaFinal path={PAGE.path} cta="blog-finale" />
    </>
  );
}
