import JsonLd from '@/components/agria/seo/JsonLd';
import { CtaFinal, DirectAnswer, Faq } from '@/components/v2/sections';
import { HomeConnect, HomeDemo, HomeFilm, HomeHero, HomeMethod, HomeProjects, HomeQuotes, HomeServices, HomeTeam, HomeWorlds, SectorStrip } from '@/components/v2/home/sections';
import HomeSocial from '@/components/v2/home/HomeSocial';
import VillaShowcase from '@/components/v2/villa/VillaShowcase';
import { definition, faq, feed, film, meta } from '@/content/v2/home';
import { pageMetadata } from '@/lib/seo';
import { faqNode, graph, videoNode, webPageNode } from '@/lib/schema';

// Home (ordine del 27/12/2026). Testi: content/v2/home.js. Organizzazione e sito
// (WebSite, name "Agria System") sono nel layout. In home c'è un solo lavoro di
// un cliente con le immagini, Villa Relax con il modello 3D, per scelta di
// Matteo; gli altri compaiono nella sezione progetti senza schermate.
export const metadata = pageMetadata(meta);

export default function Home() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...meta, breadcrumb: false, about: true }), faqNode(faq.items, '/'), videoNode(film, '/')])} />
      <HomeHero />
      <SectorStrip />
      <DirectAnswer q={definition.q} a={definition.a} split />
      <HomeFilm />
      <HomeServices />
      <HomeConnect />
      <HomeSocial copy={feed} />
      <HomeWorlds />
      <VillaShowcase />
      <HomeDemo />
      <HomeProjects />
      <HomeMethod />
      <HomeQuotes />
      <Faq title={faq.title} items={faq.items} id="home-faq" />
      <HomeTeam />
      <CtaFinal path="/" cta="home-finale" />
    </>
  );
}
