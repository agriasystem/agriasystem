import JsonLd from '@/components/agria/seo/JsonLd';
import { CtaFinal, DirectAnswer, Faq } from '@/components/v2/sections';
import { HomeConnect, HomeDemo, HomeHero, HomeMethod, HomeProjects, HomeQuotes, HomeServices, HomeTeam, HomeWorlds, SectorStrip } from '@/components/v2/home/sections';
import { definition, faq, meta } from '@/content/v2/home';
import { pageMetadata } from '@/lib/seo';
import { faqNode, graph, webPageNode } from '@/lib/schema';

// Home (struttura del 26/12/2026). Testi: content/v2/home.js. Organizzazione e
// sito (WebSite, name "Agria System") sono nel layout. I lavori dei clienti
// compaiono solo nella sezione progetti, senza schermate.
export const metadata = pageMetadata(meta);

export default function Home() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...meta, breadcrumb: false, about: true }), faqNode(faq.items, '/')])} />
      <HomeHero />
      <SectorStrip />
      <DirectAnswer q={definition.q} a={definition.a} split />
      <HomeWorlds />
      <HomeServices />
      <HomeDemo />
      <HomeConnect />
      <HomeMethod />
      <HomeProjects />
      <HomeQuotes />
      <HomeTeam />
      <Faq title={faq.title} items={faq.items} id="home-faq" />
      <CtaFinal path="/" cta="home-finale" />
    </>
  );
}
