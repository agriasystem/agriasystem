import JsonLd from '@/components/agria/seo/JsonLd';
import { CtaFinal, DirectAnswer, Faq, PageHero } from '@/components/v2/sections';
import { ButtonLink, FormButton } from '@/components/v2/ui';
import { HomeConnect, HomeDemo, HomeFit, HomeProjects, HomeQuotes, HomeServices, HomeTeam, SectorStrip, Showcase } from '@/components/v2/home/sections';
import { definition, faq, hero, meta } from '@/content/v2/home';
import { pageMetadata } from '@/lib/seo';
import { faqNode, graph, webPageNode } from '@/lib/schema';

// Home (Prompt 38, punto 7.1). Testi: content/v2/home.js. Organizzazione e
// sito (WebSite, name "Agria System") sono nel layout.
export const metadata = pageMetadata(meta);

export default function Home() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...meta, breadcrumb: false, about: true }), faqNode(faq.items, '/')])} />
      <PageHero h1={hero.h1} sub={hero.sub} wide h1Width="max-w-[17em]" after={<Showcase />} className="!pb-10">
        <FormButton cta="home-hero" size="lg" />
        <ButtonLink href={hero.secondary.href} variant="secondary" size="lg" arrow={false} external data-cta="home-hero-assistente">
          {hero.secondary.label}
        </ButtonLink>
      </PageHero>
      <SectorStrip />
      <DirectAnswer q={definition.q} a={definition.a} split />
      <HomeProjects />
      <HomeServices />
      <HomeDemo />
      <HomeConnect />
      <HomeFit />
      <HomeQuotes />
      <HomeTeam />
      <Faq title={faq.title} items={faq.items} id="home-faq" />
      <CtaFinal path="/" cta="home-finale" />
    </>
  );
}
