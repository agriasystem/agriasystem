import Icon from './Icon';
import Filari from './Filari';
import { cx } from './ui';

// Scene illustrate: al posto delle schermate dei clienti, piccole interfacce
// disegnate in HTML su un fondo con la trama a filari. Nomi e dati sono di
// esempio. Tutte componenti server; il movimento è in globals.css: comparsa in
// ordine (.v2-step), poi le righe si accendono a turno finché la scena è sullo
// schermo (.v2-row, .v2-nudge, .v2-beat). Solo transform e opacity.
// scene: { type, tone, note?, ...dati del tipo } (content/v2/subservices.js,
// content/v2/home.js). Toni: bosco, grano, vino, olio, terra, notte.

// i: ordine di comparsa; turn: posto nel giro delle righe che si accendono
const step = (i, turn = i) => ({ '--sd': `${120 + i * 180}ms`, '--i': turn });

export function Window({ title, children, className = '' }) {
  return (
    <div className={cx('overflow-hidden rounded-v2-card bg-agria-white text-agria-graphite shadow-v2-pop', className)}>
      <div className="flex items-center gap-2 border-b border-agria-border px-4 py-2.5">
        <span aria-hidden="true" className="v2-dot h-2 w-2 shrink-0 rounded-full bg-agria-green-bright" />
        <span className="truncate text-[0.8125rem] font-medium">{title}</span>
      </div>
      {children}
    </div>
  );
}

function Note({ note, i }) {
  if (!note) return null;
  return (
    <div className="v2-step relative z-10 -mt-4 ml-auto mr-0 flex w-fit max-w-[88%] items-center gap-3 rounded-v2-card bg-agria-ink px-4 py-3 text-agria-white shadow-v2-pop sm:-mr-3" style={step(i)}>
      <span aria-hidden="true" className="v2-pop-in inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-v2-tile bg-agria-green-bright text-agria-ink">
        <Icon name={note.icon} size={19} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium leading-snug">{note.title}</span>
        <span className="block text-[0.8125rem] leading-snug text-agria-white/70">{note.text}</span>
      </span>
    </div>
  );
}

// Fumetti: me = il cliente
export function Bubble({ me, children, className = '', style }) {
  return (
    <p
      style={style}
      className={cx(
        'w-fit max-w-[86%] rounded-[12px] px-3.5 py-2.5 text-[0.9375rem] leading-snug',
        me ? 'ml-auto rounded-br-[3px] bg-agria-green-dark text-agria-white' : 'rounded-bl-[3px] bg-agria-offwhite text-agria-graphite',
        className
      )}
    >
      {children}
    </p>
  );
}

const TYPES = {
  // vecchi indirizzi → pagine nuove
  map: ({ scene }) => (
    <Window title={scene.title}>
      <ul className="divide-y divide-agria-border pb-5">
        {scene.rows.map(([from, to], i) => (
          <li key={from} className="v2-step v2-row grid grid-cols-[1fr_auto_6rem] items-center gap-3 px-4 py-3 font-agria-mono text-[0.8125rem]" style={step(i)}>
            <span className="truncate text-agria-grey line-through decoration-agria-grey/50">{from}</span>
            <span aria-hidden="true" className="text-agria-green-dark">→</span>
            <span className="font-medium">{to}</span>
          </li>
        ))}
      </ul>
    </Window>
  ),
  // pagina nel browser
  browser: ({ scene }) => (
    <Window title={scene.url}>
      <div className="v2-step px-5 pb-10 pt-7 sm:px-8 sm:pt-10" style={step(0)}>
        <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-dark">{scene.eyebrow}</p>
        <p className="mt-3 text-[1.625rem] font-medium leading-tight tracking-[-0.015em] sm:text-[2rem]">{scene.title}</p>
        <p className="mt-3 max-w-[22rem] text-base leading-relaxed text-agria-grey">{scene.text}</p>
        <span className="v2-tap mt-6 inline-flex rounded-v2-btn bg-agria-green-bright px-5 py-2.5 text-[0.9375rem] font-medium text-agria-ink">{scene.button}</span>
      </div>
    </Window>
  ),
  // passaggio da un negozio all'altro
  transfer: ({ scene }) => (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="v2-step rounded-v2-card bg-agria-white/85 p-4 text-agria-graphite" style={step(0)}>
          <p className="text-[0.9375rem] font-medium">{scene.from.title}</p>
          <p className="mt-0.5 text-sm text-agria-grey">{scene.from.text}</p>
        </div>
        <div className="v2-step rounded-v2-card bg-agria-ink p-4 text-agria-white shadow-v2-pop" style={step(1)}>
          <p className="text-[0.9375rem] font-medium">{scene.to.title}</p>
          <p className="mt-0.5 text-sm text-agria-white/70">{scene.to.text}</p>
        </div>
      </div>
      <Window title="Trasferimento">
        <ul className="divide-y divide-agria-border">
          {scene.rows.map((row, i) => (
            <li key={row} className="v2-step v2-row flex items-center justify-between gap-3 px-4 py-3 text-[0.9375rem]" style={step(i + 2, i)}>
              {row}
              <span className="v2-pop-in text-agria-green-dark">
                <Icon name="check" size={18} />
              </span>
            </li>
          ))}
        </ul>
      </Window>
    </div>
  ),
  // prodotto unico
  shop: ({ scene }) => (
    <Window title={scene.title || 'Il vostro negozio'}>
      <div className="grid gap-5 p-5 sm:grid-cols-[0.8fr_1fr] sm:p-6">
        <div aria-hidden="true" className="v2-step flex min-h-[150px] items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark" style={step(0)}>
          <span className="v2-beat">
            <Icon name={scene.icon || 'olive'} size={72} strokeWidth={1} />
          </span>
        </div>
        <div className="v2-step pb-4" style={step(1)}>
          <p className="text-lg font-medium leading-snug">{scene.product}</p>
          <p className="mt-1 text-sm text-agria-grey">{scene.detail}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {scene.options.map((option) => (
              <li key={option} className={cx('rounded-v2-btn border px-3 py-1.5 text-sm', option === (scene.selected || '3 litri') ? 'border-agria-green-dark font-medium text-agria-green-dark' : 'border-agria-border text-agria-grey')}>
                {option}
              </li>
            ))}
          </ul>
          <span className="v2-tap mt-4 inline-flex w-full justify-center rounded-v2-btn bg-agria-green-bright px-5 py-2.5 text-[0.9375rem] font-medium text-agria-ink">{scene.button}</span>
        </div>
      </div>
    </Window>
  ),
  // elenco di un gestionale
  table: ({ scene }) => (
    <Window title={scene.title}>
      <table className="w-full table-fixed text-left text-[0.875rem] leading-snug sm:text-[0.9375rem]">
        <thead>
          <tr className="font-agria-mono text-xs uppercase tracking-[0.04em] text-agria-grey">
            {scene.columns.map((column) => (
              <th key={column} scope="col" className="px-3 pb-1.5 pt-3 font-normal sm:px-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scene.rows.map((row, i) => (
            <tr key={row[0]} className="v2-step v2-row border-t border-agria-border align-top" style={step(i)}>
              {row.map((cell, c) => (
                <td key={cell} className={cx('px-3 py-3 sm:px-4', c === 0 && 'font-medium', c === row.length - 1 && 'text-agria-green-dark')}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="h-5" />
    </Window>
  ),
  // schermata di un telefono
  phone: ({ scene }) => (
    <div className="mx-auto w-full max-w-[300px] rounded-[26px] border-[6px] border-agria-ink bg-agria-white pb-8 text-agria-graphite shadow-v2-pop">
      <p className="px-5 pb-3 pt-6 text-lg font-medium">{scene.title}</p>
      <ul className="divide-y divide-agria-border border-y border-agria-border">
        {scene.rows.map(([name, detail], i) => (
          <li key={name} className="v2-step v2-row px-5 py-3.5" style={step(i)}>
            <span className={cx('block text-[0.9375rem] font-medium', detail === 'Esaurita' && 'text-agria-grey line-through')}>{name}</span>
            <span className="mt-0.5 block text-sm text-agria-green-dark">{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  ),
  // conversazione
  chat: ({ scene }) => (
    <Window title={scene.channel}>
      <div className="space-y-2.5 p-4 pb-8">
        {scene.messages.map((message, i) => (
          <Bubble key={message.text} me={message.me} className="v2-step v2-nudge" style={step(i * 2, i)}>
            {message.text}
          </Bubble>
        ))}
      </div>
    </Window>
  ),
  // domanda a un motore di ricerca o a un assistente AI
  search: ({ scene }) => (
    <Window title={scene.title}>
      <div className="space-y-4 p-4 pb-9 sm:p-5 sm:pb-9">
        <p className="v2-step v2-row flex items-start gap-3 rounded-[12px] border border-agria-border px-3.5 py-3 text-[0.9375rem] leading-snug" style={step(0)}>
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-agria-green-dark">
            <Icon name="search" size={18} />
          </span>
          {scene.query}
        </p>
        <p className="v2-step text-base leading-relaxed" style={step(1)}>{scene.answer}</p>
        <p className="v2-step v2-row inline-flex items-center gap-2 rounded-v2-btn bg-agria-offwhite px-3 py-1.5 font-agria-mono text-[0.8125rem] text-agria-green-dark" style={step(2)}>
          <Icon name="web" size={16} />
          {scene.source}
        </p>
      </div>
    </Window>
  ),
  // prima e dopo
  compare: ({ scene }) => (
    <div className="grid gap-3 sm:grid-cols-2">
      {[scene.before, scene.after].map((side, s) => (
        <div key={side.title} className={cx('v2-step v2-nudge rounded-v2-card p-4 sm:p-5', s ? 'bg-agria-ink text-agria-white shadow-v2-pop' : 'bg-agria-white/85 text-agria-graphite')} style={step(s * 2, s)}>
          <p className="text-[0.9375rem] font-medium leading-snug sm:min-h-[2.75em]">{side.title}</p>
          <ul className={cx('mt-3 space-y-2.5 border-t pt-3 text-[0.9375rem] leading-snug', s ? 'border-agria-white/15' : 'border-agria-graphite/15')}>
            {side.items.map((item, i) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" style={step(s * 3 + i)} className={cx('v2-pop-in mt-px h-fit', s ? 'text-agria-green-bright' : 'text-agria-grey')}>
                  <Icon name={s ? 'check' : 'close'} size={17} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  ),
  // eventi in ordine di tempo: rows [quando, che cosa]
  log: ({ scene }) => (
    <Window title={scene.title}>
      <ol className={cx('px-4 py-2 sm:px-5', scene.note && 'pb-6')}>
        {scene.rows.map(([when, what], i) => (
          <li key={what} className="v2-step v2-row -mx-2 grid grid-cols-[auto_auto_1fr] items-stretch gap-3 rounded-v2-tile px-2 text-[0.9375rem] leading-snug sm:grid-cols-[5.25rem_auto_1fr]" style={step(i)}>
            <span className="min-w-[2.75rem] py-2.5 font-agria-mono text-[0.8125rem] leading-[1.6] text-agria-grey">{when}</span>
            <span aria-hidden="true" className="relative flex w-3 justify-center">
              <span className={cx('absolute w-px bg-agria-border', i === 0 ? 'top-4' : 'top-0', i === scene.rows.length - 1 ? 'h-4' : 'bottom-0')} />
              <span className={cx('v2-beat relative mt-[14px] h-2.5 w-2.5 rounded-full border-2 border-agria-white', i === scene.rows.length - 1 ? 'bg-agria-green-dark' : 'bg-agria-grey/50')} />
            </span>
            <span className="py-2.5">{what}</span>
          </li>
        ))}
      </ol>
    </Window>
  ),
  // email ricevuta o inviata: rows [etichetta, valore]
  email: ({ scene }) => (
    <Window title={scene.from}>
      <div className="p-4 pb-7 sm:p-5 sm:pb-8">
        <p className="v2-step text-lg font-medium leading-snug" style={step(0)}>{scene.subject}</p>
        <dl className="mt-3 divide-y divide-agria-border border-y border-agria-border text-[0.9375rem]">
          {scene.rows.map(([label, value], i) => (
            <div key={label} className="v2-step v2-row flex justify-between gap-5 py-2.5" style={step(i + 1, i)}>
              <dt className="text-agria-grey">{label}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {scene.button && <span className="v2-tap mt-4 inline-flex rounded-v2-btn bg-agria-green-bright px-4 py-2 text-[0.9375rem] font-medium text-agria-ink">{scene.button}</span>}
      </div>
    </Window>
  ),
  // mese di un calendario: offset = giorni vuoti prima dell'1 (lunedì = 0)
  calendar: ({ scene }) => (
    <Window title={scene.month}>
      <div className="p-4 pb-8 sm:p-5 sm:pb-9">
        <div aria-hidden="true" className="grid grid-cols-7 gap-1 text-center text-[0.875rem]">
          {['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((day, i) => (
            <span key={i} className="pb-1 font-agria-mono text-xs text-agria-grey">
              {day}
            </span>
          ))}
          {Array.from({ length: scene.offset }, (_, i) => (
            <span key={`v${i}`} />
          ))}
          {Array.from({ length: scene.days }, (_, i) => {
            const day = i + 1;
            const on = scene.picked.includes(day);
            const full = scene.full.includes(day);
            return (
              <span
                key={day}
                className={cx(
                  'flex aspect-[1.25] items-center justify-center rounded-v2-tile',
                  on && 'v2-pop-in bg-agria-green-dark font-medium text-agria-white',
                  full && 'text-agria-grey/70 line-through',
                  !on && !full && 'bg-agria-offwhite'
                )}
                style={on ? step(scene.picked.indexOf(day) + 1) : undefined}
              >
                {on ? (
                  <span className="v2-beat" style={step(0, scene.picked.indexOf(day))}>
                    {day}
                  </span>
                ) : (
                  day
                )}
              </span>
            );
          })}
        </div>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-agria-grey">
          {scene.legend.map((item, i) => (
            <span key={item} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={cx('h-2.5 w-2.5 rounded-[3px]', i ? 'bg-agria-border' : 'bg-agria-green-dark')} /> {item}
            </span>
          ))}
        </p>
      </div>
    </Window>
  ),
  // la stessa frase in più lingue: rows [codice lingua, nome, testo]
  langs: ({ scene }) => (
    <Window title={scene.title}>
      <ul className="divide-y divide-agria-border">
        {scene.rows.map(([code, name, text], i) => (
          <li key={code} className="v2-step v2-row px-4 py-3 sm:px-5" style={step(i)}>
            <span className="block font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-dark">{name}</span>
            <span lang={code} className="mt-0.5 block text-[1.0625rem] font-medium leading-snug">
              {text}
            </span>
          </li>
        ))}
      </ul>
    </Window>
  ),
  // voci con uno stato: rows [voce, stato, 'ok' | 'fix' | 'todo']
  checklist: ({ scene }) => (
    <Window title={scene.title}>
      <ul className={cx('divide-y divide-agria-border', scene.note && 'pb-5')}>
        {scene.rows.map(([label, state, kind], i) => (
          <li key={label} className="v2-step v2-row flex items-center gap-3 px-4 py-3 text-[0.9375rem] leading-snug sm:px-5" style={step(i)}>
            <span
              aria-hidden="true"
              className={cx(
                'v2-pop-in inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full',
                kind === 'ok' && 'bg-agria-green-bright/35 text-agria-green-dark',
                kind === 'fix' && 'bg-[#F8E3DB] text-[#9A3412]',
                kind === 'todo' && 'bg-agria-offwhite text-agria-grey'
              )}
            >
              <Icon name={{ ok: 'check', fix: 'close', todo: 'calendar' }[kind]} size={16} />
            </span>
            <span className="min-w-0 flex-1 font-medium">{label}</span>
            <span className={cx('text-right text-sm', kind === 'fix' ? 'text-[#9A3412]' : 'text-agria-grey')}>{state}</span>
          </li>
        ))}
      </ul>
    </Window>
  ),
  // chi può vedere che cosa: columns, rows [ruolo, true/false per colonna]
  roles: ({ scene }) => (
    <Window title={scene.title}>
      <table className="w-full table-fixed text-left text-[0.875rem] leading-snug sm:text-[0.9375rem]">
        <thead>
          <tr className="font-agria-mono text-xs uppercase tracking-[0.03em] text-agria-grey">
            <th scope="col" className="w-[34%] px-3 pb-2 pt-3 font-normal sm:px-4">Chi</th>
            {scene.columns.map((column) => (
              <th key={column} scope="col" className="px-1 pb-2 pt-3 text-center font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scene.rows.map(([role, ...cells], i) => (
            <tr key={role} className="v2-step v2-row border-t border-agria-border" style={step(i)}>
              <th scope="row" className="px-3 py-3 font-medium sm:px-4">
                {role}
              </th>
              {cells.map((on, c) => (
                <td key={c} className="px-1 py-3">
                  <span className={cx('mx-auto flex h-6 w-10 items-center rounded-full p-[3px]', on ? 'justify-end bg-agria-green-dark' : 'justify-start bg-agria-border')}>
                    <span aria-hidden="true" className={cx('h-[18px] w-[18px] rounded-full bg-agria-white', on && 'v2-knob')} />
                    <span className="sr-only">{on ? 'sì' : 'no'}</span>
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Window>
  ),
  // colonne di una trattativa: columns [{ title, cards: [[nome, dettaglio]] }]
  kanban: ({ scene }) => (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {scene.columns.map((column, c) => (
        <div key={column.title} className={cx('rounded-v2-card bg-agria-white/90 p-2.5 text-agria-graphite', c === 2 && 'hidden sm:block')}>
          <p className="flex items-center justify-between px-1 pb-2 text-[0.8125rem] font-medium">
            {column.title}
            <span className="font-agria-mono text-xs text-agria-grey">{column.cards.length}</span>
          </p>
          <ul className="space-y-2">
            {column.cards.map(([name, detail], i) => (
              <li key={name} className="v2-step v2-nudge rounded-v2-tile border border-agria-border bg-agria-white p-2.5 shadow-v2-btn" style={step(c * 2 + i)}>
                <span className="block text-[0.875rem] font-medium leading-snug">{name}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-agria-grey">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  ),
  // indice di un documento consegnato
  doc: ({ scene }) => (
    <div className="mx-auto max-w-[360px] rounded-[6px] bg-agria-white p-6 pb-10 text-agria-graphite shadow-v2-pop sm:p-8 sm:pb-12">
      <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-dark">{scene.eyebrow}</p>
      <p className="mt-2 text-xl font-medium leading-tight">{scene.title}</p>
      <ol className="mt-5 divide-y divide-agria-border border-t border-agria-border">
        {scene.rows.map((row, i) => (
          <li key={row} className="v2-step v2-row flex gap-3 py-2.5 text-[0.9375rem] leading-snug" style={step(i)}>
            <span className="font-agria-mono text-xs leading-[1.7] text-agria-grey">{i + 1}</span>
            {row}
          </li>
        ))}
      </ol>
    </div>
  ),
  // passaggi in ordine
  flow: ({ scene }) => (
    <ol className="space-y-2.5">
      {scene.steps.map((item, i) => (
        <li
          key={item.title}
          style={step(i)}
          className={cx('v2-step v2-nudge flex items-center gap-3.5 rounded-v2-card p-3.5 shadow-v2-pop', item.human ? 'bg-agria-green-bright text-agria-ink' : 'bg-agria-white text-agria-graphite')}
        >
          <span aria-hidden="true" className={cx('v2-beat inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile', item.human ? 'bg-agria-ink text-agria-green-bright' : 'bg-agria-offwhite text-agria-green-dark')}>
            <Icon name={item.icon} size={21} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.9375rem] font-medium leading-snug">{item.title}</span>
            <span className={cx('block text-sm leading-snug', item.human ? 'text-agria-ink/80' : 'text-agria-grey')}>{item.text}</span>
          </span>
        </li>
      ))}
    </ol>
  ),
};

// caption={false}: solo dove la scena illustra un percorso, senza dati di esempio
export default function Scene({ scene, className = '', compact = false, caption = true }) {
  const Type = TYPES[scene.type];
  const count = (scene.rows || scene.steps || scene.messages || []).length;
  // righe che si accendono a turno: due per i confronti, tre per calendario e vetrina
  const turns = Math.max(3, count || (scene.columns ? scene.columns.length * 2 : 3));
  return (
    <figure data-view style={{ '--n': turns }} className={cx('v2-scene flex flex-col justify-center rounded-v2-panel', `v2-tone-${scene.tone}`, compact ? 'p-4 py-6 sm:p-7' : 'px-4 py-7 sm:p-10', className)}>
      <Filari />
      <div className="mx-auto w-full max-w-[460px]">
        <Type scene={scene} />
        <Note note={scene.note || scene.card} i={count + 1} />
      </div>
      {caption && <figcaption className="mt-5 text-center font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-white">Esempio illustrativo</figcaption>}
    </figure>
  );
}
