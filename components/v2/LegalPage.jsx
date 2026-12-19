import { PageHero } from './sections';
import { Section, Wrap } from './ui';
import { RICH_TEXT_AGRIA, renderRichText } from '@/lib/richtext';
import JsonLd from '@/components/agria/seo/JsonLd';
import { graph, webPageNode } from '@/lib/schema';

// Pagina legale nel modello v2: apertura con la data di ultimo aggiornamento
// (page.updated), poi le sezioni in una colonna di lettura. Ogni sezione:
// paragraphs, list, after, list2, after2 (in quest'ordine, tutti facoltativi).
// I testi restano in content/agria/legale.js.
const UPDATED_LABEL = 'Ultimo aggiornamento';
const formatDate = (iso) => new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const P = 'text-[1.0625rem] leading-relaxed text-agria-graphite/90';

function Paragraphs({ items }) {
  return (items || []).map((text, i) => (
    <p key={i} className={P}>
      {renderRichText(text, RICH_TEXT_AGRIA)}
    </p>
  ));
}

function List({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-agria-green-dark">
      {items.map((text, i) => (
        <li key={i} className={P}>
          {renderRichText(text, RICH_TEXT_AGRIA)}
        </li>
      ))}
    </ul>
  );
}

export default function LegalPage({ page, id }) {
  const updated = formatDate(page.updated);
  return (
    <>
      <JsonLd data={graph(webPageNode({ ...page.meta, breadcrumb: false, extra: { dateModified: page.updated } }))} />
      <PageHero label={`${UPDATED_LABEL}: ${updated}`} h1={page.title} sub={page.lead} className="!pb-8" />
      <Section className="!pt-0" aria-label={page.title}>
        <Wrap>
          <div className="mx-auto flex max-w-[44.75em] flex-col gap-12 border-t border-agria-border pt-12">
            {page.sections.map((section) => (
              <section key={section.h2} className="flex flex-col gap-4">
                <h2 className="text-v2-h3 text-agria-graphite">{section.h2}</h2>
                <Paragraphs items={section.paragraphs} />
                <List items={section.list} />
                <Paragraphs items={section.after} />
                <List items={section.list2} />
                <Paragraphs items={section.after2} />
              </section>
            ))}
            <p className="text-sm text-agria-grey" id={`${id}-aggiornamento`}>
              {UPDATED_LABEL}: <time dateTime={page.updated}>{updated}</time>
            </p>
          </div>
        </Wrap>
      </Section>
    </>
  );
}
