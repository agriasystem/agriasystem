import Image from 'next/image';
import Link from 'next/link';
import AgriaImage from '@/components/agria/media/AgriaImage';
import PhotoCredit from '@/components/agria/media/PhotoCredit';
import Scene from '../Scene';
import CommissionCalculator from './CommissionCalculator';
import { ButtonLink, FormButton, cx, whole } from '../ui';
import { RICH_TEXT_AGRIA, renderRichText } from '@/lib/richtext';

// =====================================================================
//  Blocchi degli articoli: dentro `paragraphs`, accanto alle stringhe, un
//  articolo può avere oggetti con un campo `type`.
//  - { type: 'steps', items: [[titolo, testo], …] }        passaggi numerati
//  - { type: 'table', caption, columns, rows, numbers }    tabella; numbers: colonne
//                                                          di cifre a destra
//  - { type: 'scene', scene }                              esempio illustrato
//                                                          (tipi in Scene.jsx)
//  - { type: 'tool', name, id, cta, sector, goal }         strumento interattivo
//  - { type: 'photo', ...agriaImage(chiave), caption? }   foto vera, con l'autore
//  - { type: 'case', title, text, label, href, image? }   un progetto vero
//  - { type: 'cta', label, href, cta }                     invito a una pagina
//  - { type: 'invite', title, text, label? }              riquadro nero che apre il
//                                                          modulo, con le risposte di
//                                                          `form` già date
//  Regola: un riquadro `invite` e un `cta` per articolo, oltre alla risposta in
//  apertura e al modulo in fondo. Mai due inviti nella stessa sezione.
// =====================================================================

const TOOLS = { 'commissioni-booking': CommissionCalculator };
const text = 'text-[1.0625rem] leading-[1.75] text-agria-graphite/90';

const BLOCKS = {
  steps: ({ items }) => (
    <ol className="flex flex-col gap-5">
      {items.map(([title, body], i) => (
        <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
          <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-agria-border font-agria-mono text-sm text-agria-green-dark">
            {i + 1}
          </span>
          <div>
            <h3 className="pt-1 text-lg font-medium leading-snug text-agria-graphite">{whole(title)}</h3>
            <p className={cx(text, 'mt-1.5')}>{renderRichText(body, RICH_TEXT_AGRIA)}</p>
          </div>
        </li>
      ))}
    </ol>
  ),
  // le tabelle di solo testo, sul telefono, diventano una scheda per riga
  table: ({ caption, columns, rows, numbers = [] }) => {
    const cards = !numbers.length;
    const pad = numbers.length > 2 ? 'px-2.5 sm:px-5' : 'px-3.5 sm:px-5'; // quattro colonne stanno su un telefono
    return (
    <figure className="m-0 overflow-hidden rounded-v2-card border border-agria-border">
      <div tabIndex={0} role="group" aria-label={caption} className="v2-focus overflow-x-auto">
        <table className={cx('w-full border-collapse text-left text-[0.9375rem] leading-snug text-agria-graphite sm:text-base', cards && 'max-sm:block')}>
          <thead className={cards ? 'max-sm:sr-only' : undefined}>
            <tr className="bg-agria-offwhite align-bottom">
              {columns.map((column, c) => (
                <th key={column} scope="col" className={cx(pad, 'py-3 font-medium', numbers.includes(c) && 'text-right')}>
                  {whole(column)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={cards ? 'max-sm:block' : undefined}>
            {rows.map((row) => (
              <tr key={row[0]} className={cx('border-t border-agria-border align-top', cards && 'max-sm:block max-sm:py-4 max-sm:first:border-t-0')}>
                {row.map((cell, c) => {
                  const Cell = c === 0 ? 'th' : 'td';
                  return (
                    <Cell key={c} {...(c === 0 ? { scope: 'row' } : { 'data-label': columns[c] })} className={cx(pad, cards ? 'max-sm:block max-sm:pb-2 sm:py-3.5' : 'py-3.5', c === 0 ? 'font-medium' : 'text-agria-graphite/90', cards && c === 0 && 'max-sm:text-[1.0625rem]', cards && c > 0 && 'max-sm:text-base max-sm:leading-relaxed max-sm:before:block max-sm:before:text-sm max-sm:before:text-agria-grey max-sm:before:content-[attr(data-label)]', numbers.includes(c) && 'whitespace-nowrap text-right tabular-nums')}>
                      {renderRichText(cell, RICH_TEXT_AGRIA)}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="border-t border-agria-border bg-agria-offwhite px-3.5 py-3 text-sm leading-relaxed text-agria-grey sm:px-5">{caption}</figcaption>}
    </figure>
    );
  },
  scene: ({ scene }) => <Scene scene={scene} compact />,
  photo: ({ src, alt, credit, caption }) => (
    <figure className="m-0">
      <div className="relative aspect-[3/2] overflow-hidden rounded-v2-panel bg-agria-offwhite">
        <AgriaImage src={src} alt={alt} fill sizes="(min-width: 1024px) 676px, 94vw" className="object-cover" />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
        {caption && <span className="text-sm leading-relaxed text-agria-grey">{caption}</span>}
        <PhotoCredit as="span" credit={credit} />
      </figcaption>
    </figure>
  ),
  tool: ({ name, id, ...rest }) => {
    const Tool = TOOLS[name];
    return (
      <div id={id} data-concierge-off="" className="scroll-mt-28">
        <Tool {...rest} />
      </div>
    );
  },
  case: ({ title, text: body, label, href, image }) => (
    <aside className="overflow-hidden rounded-v2-card border border-agria-border">
      {image && <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 676px, 94vw" className="h-auto w-full border-b border-agria-border" />}
      <div className="p-5 sm:p-7">
        <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-dark">Un caso vero</p>
        <h3 className="mt-3 text-lg font-medium leading-snug text-agria-graphite">{whole(title)}</h3>
        <p className={cx(text, 'mt-2')}>{renderRichText(body, RICH_TEXT_AGRIA)}</p>
        <Link href={href} className="v2-link mt-4">
          {label} <span aria-hidden="true" className="v2-arrow">→</span>
        </Link>
      </div>
    </aside>
  ),
  cta: ({ label, href, cta }) => (
    <p>
      <ButtonLink href={href} variant="secondary" data-cta={cta} className="w-full !whitespace-normal text-center sm:w-auto">
        <span>{whole(label)}</span>
      </ButtonLink>
    </p>
  ),
  invite: ({ title, text: body, label, cta, form }) => (
    <aside data-concierge-off="" className="flex flex-col gap-5 rounded-v2-panel bg-agria-ink p-5 text-agria-white sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7">
      <div className="min-w-0">
        <p className="text-xl font-medium leading-snug">{whole(title)}</p>
        <p className="mt-2 text-pretty text-base leading-relaxed text-agria-white/75">{body}</p>
      </div>
      <FormButton cta={cta} sector={form?.sector} goal={form?.goal} className="w-full shrink-0 sm:w-auto">
        {label}
      </FormButton>
    </aside>
  ),
};

export default function Block({ block, post }) {
  const Type = BLOCKS[block.type];
  if (!Type) return null;
  return block.type === 'invite' ? <Type cta={`articolo-${post.slug}-meta`.slice(0, 60)} form={post.form} {...block} /> : <Type {...block} />;
}

// Testo semplice di un blocco, per contare le parole
export const blockText = (block) =>
  typeof block === 'string'
    ? block
    : [block.title, block.text, block.caption, block.label, ...(block.columns || []), ...(block.rows || []).flat(), ...(block.items || []).flat()].filter((value) => typeof value === 'string').join(' ');
