import { notFound } from 'next/navigation';
import Icon, { ICONS } from '@/components/v2/Icon';
import SiteScripts from '@/components/v2/SiteScripts';
import { ArrowChip, Breadcrumbs, ButtonLink, FormButton, IconBox, Label, Section, Tags, TextLink, Title, WhatsAppButton, Wrap, stagger } from '@/components/v2/ui';
import { CheckList, DirectAnswer, Faq, ProjectCard, ServiceTile, StepsRow } from '@/components/v2/sections';
import { services } from '@/content/v2/services';
import { projects } from '@/content/v2/projects';

// Anteprima interna del design system v2 (Prompt 38, punto 4): colori, testi,
// bottoni e componenti di components/v2. Visibile in sviluppo e nelle anteprime
// con NEXT_PUBLIC_DESIGN_PREVIEW=true; sempre noindex.
const PREVIEW_ENABLED = process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_DESIGN_PREVIEW === 'true';

export const metadata = {
  title: 'Design system v2 — anteprima interna',
  description: 'Anteprima interna dei colori e dei componenti del sito Agria System.',
  robots: { index: false, follow: false },
};

const COLORS = [
  ['Verde', '#4F8F57', 'bg-agria-green', 'Icone e linee degli schemi'],
  ['Verde scuro', '#3A6E44', 'bg-agria-green-dark', 'Link e testi verdi su chiaro'],
  ['Accento', '#7AE098', 'bg-agria-green-bright', 'Bottoni primari, con testo inchiostro'],
  ['Inchiostro', '#080C0A', 'bg-agria-ink', 'Pannelli scuri, testo dei bottoni'],
  ['Grafite', '#111111', 'bg-agria-graphite', 'Testo'],
  ['Grigio', '#6B706C', 'bg-agria-grey', 'Testo secondario, seconda frase dei titoli'],
  ['Bordo', '#E4E8E3', 'bg-agria-border', 'Bordi, etichette, pannello del footer'],
  ['Pannello', '#F6F7F4', 'bg-agria-offwhite', 'Pannelli e tessere'],
];

const TYPE = [
  ['H1 · 500 · clamp(2.5rem, 5.2vw, 5rem) · 1.05', 'text-v2-h1', 'Più prenotazioni dirette.'],
  ['H2 · clamp(2rem, 3.1vw, 3rem) · 1.15', 'text-v2-h2', 'Un pezzo alla volta.'],
  ['H3', 'text-v2-h3', 'Sviluppiamo tutto internamente.'],
  ['Sottotitolo · clamp(1.125rem, 1.6vw, 1.5rem)', 'text-v2-sub text-agria-grey', 'Siti, e-commerce, gestionali e assistenti AI.'],
];

const FAQ = [
  { q: 'Prima domanda di esempio?', a: 'Risposta di esempio, aperta al caricamento.' },
  { q: 'Seconda domanda di esempio?', a: 'Risposta di esempio.' },
];

function Block({ title, children }) {
  return (
    <Section className="border-t border-agria-border">
      <Wrap>
        <Label className="mb-6">{title}</Label>
        {children}
      </Wrap>
    </Section>
  );
}

export default function DesignSystemPage() {
  if (!PREVIEW_ENABLED) notFound();
  return (
    <main>
      <Section>
        <Wrap>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Design system v2', path: '/design-system' }]} className="mb-6 [&>ol]:justify-start" />
          <Title as="h1" size="h1" title={['Design system v2.', 'Anteprima interna.']} />
        </Wrap>
      </Section>

      <Block title="Colori">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {COLORS.map(([name, hex, cls, use]) => (
            <li key={hex} className="overflow-hidden rounded-v2-card border border-agria-border">
              <div className={`h-20 ${cls}`} />
              <div className="p-3">
                <p className="font-medium">{name}</p>
                <p className="font-agria-mono text-xs text-agria-grey">{hex}</p>
                <p className="mt-1 text-sm text-agria-grey">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Testi">
        <div className="space-y-8">
          {TYPE.map(([name, cls, sample]) => (
            <div key={name}>
              <p className="font-agria-mono text-xs text-agria-grey">{name}</p>
              <p className={`mt-2 ${cls}`}>{sample}</p>
            </div>
          ))}
          <Title title={['Titolo in due toni,', 'con la seconda frase in grigio.']} />
          <Label>Etichetta in Plex Mono</Label>
          <Tags items={['SITO WEB', 'SEO E GEO', 'CONCIERGE AI']} />
        </div>
      </Block>

      <Block title="Bottoni e collegamenti">
        <div className="flex flex-wrap items-center gap-3">
          <FormButton cta="design-system" size="lg" />
          <FormButton cta="design-system" />
          <WhatsAppButton cta="design-system" path="/" />
          <ButtonLink href="/progetti" variant="dark">
            Guardate i progetti
          </ButtonLink>
          <ButtonLink href="/servizi" variant="secondary">
            Tutti i servizi
          </ButtonLink>
          <TextLink href="/progetti">Collegamento con freccia</TextLink>
          <ArrowChip label="Scopri" />
        </div>
      </Block>

      <Block title="Icone (SVG in linea)">
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-9">
          {ICONS.map((name) => (
            <li key={name} className="v2-tile flex flex-col items-center gap-2 !p-3 text-center">
              <Icon name={name} />
              <span className="font-agria-mono text-[11px] text-agria-grey">{name}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Tessere, pannelli e schede">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((service, i) => (
            <ServiceTile key={service.slug} service={service} i={i} />
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div data-reveal className="v2-panel p-8">
            <IconBox name="layers" />
            <p className="mt-6 text-v2-h3">Pannello chiaro, raggio 16.</p>
            <CheckList items={['Prima voce', 'Seconda voce']} className="mt-4" />
          </div>
          <div data-reveal style={stagger(1)} className="rounded-v2-panel bg-agria-ink p-8">
            <p className="text-v2-h3 text-agria-white">Pannello scuro.</p>
            <CheckList items={['Prima voce', 'Seconda voce']} dark className="mt-4" />
          </div>
        </div>
        <div className="mt-4">
          <ProjectCard project={projects[0]} />
        </div>
      </Block>

      <Block title="Passi">
        <StepsRow
          items={[
            { title: 'Primo passo', text: 'Testo di esempio.' },
            { title: 'Secondo passo', text: 'Testo di esempio.' },
            { title: 'Terzo passo', text: 'Testo di esempio.' },
          ]}
        />
      </Block>

      <DirectAnswer q="Risposta diretta: la domanda in H2?" a="La risposta di 40-60 parole sta in un pannello chiaro, subito sotto l'apertura della pagina." />
      <Faq items={FAQ} />
      <SiteScripts />
    </main>
  );
}
