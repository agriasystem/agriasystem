import JsonLd from '@/components/agria/seo/JsonLd';
import { HeroButtons, PageHero, CtaFinal } from '@/components/v2/sections';
import { HomeConnect, HomeDemo, HomeFit, HomeProjects, HomeQuotes, HomeServices, HomeTeam, SectorStrip, Showcase } from '@/components/v2/home/sections';
import { hero, meta } from '@/content/v2/home';
import { pageMetadata } from '@/lib/seo';
import { graph, webPageNode } from '@/lib/schema';

// Home (Prompt 38, punto 7.1). Testi: content/v2/home.js. Organizzazione e
// sito (WebSite, name "Agria System") sono nel layout.
export const metadata = pageMetadata(meta);

export default function Home() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...meta, breadcrumb: false, about: true })])} />
      <PageHero h1={hero.h1} sub={hero.sub} wide after={<Showcase />} className="!pb-10">
        <HeroButtons cta="home" path="/" />
      </PageHero>
      <SectorStrip />
      <HomeProjects />
      <HomeServices />
      <HomeDemo />
      <HomeConnect />
      <HomeFit />
      <HomeQuotes />
      <HomeTeam />
      <CtaFinal path="/" cta="home-finale" />
    </>
  );
}
