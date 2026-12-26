import JsonLd from '@/components/agria/seo/JsonLd';
import { Section, Wrap } from '@/components/v2/ui';
import { CtaFinal, PageHero, PostCard } from '@/components/v2/sections';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';
import { labels } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, graph, itemListNode, webPageNode } from '@/lib/schema';

// Indice degli articoli nel modello v2: gli stessi articoli e gli stessi
// indirizzi, dal più recente.
const PAGE = {
  title: 'Blog: guide su siti, e-commerce e AI | Agria System',
  description:
    'Articoli su siti, e-commerce, prenotazioni dirette e automazioni per strutture ricettive, cantine e frantoi, con indicazioni pratiche su dove partire.',
  path: '/blog',
};
const HERO = { label: 'BLOG', title: ['Guide e approfondimenti', 'per chi ospita, produce e cucina'] };

export const metadata = pageMetadata(PAGE);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Blog', path: PAGE.path },
];

const posts = KEPT_POSTS.map((slug) => getPost(slug))
  .filter(Boolean)
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export default function Blog() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...PAGE, type: 'CollectionPage' }), breadcrumbNode(crumbs), itemListNode(posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })), PAGE.path)])} />
      <PageHero crumbs={crumbs} label={HERO.label} h1={HERO.title} />
      <Section className="!pt-0" aria-label="Articoli">
        <Wrap>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} i={i % 3} heading="h2" compact={i > 0} />
            ))}
          </div>
        </Wrap>
      </Section>
      <CtaFinal path={PAGE.path} cta="blog-finale" />
    </>
  );
}
