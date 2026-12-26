import Icon from './Icon';
import Filari from './Filari';
import { cx } from './ui';

// Scene illustrate: al posto delle schermate dei clienti, piccole interfacce
// disegnate in HTML su un fondo con la trama a filari. Nomi e dati sono di
// esempio. Tutte componenti server; la comparsa in ordine è in globals.css.
// scene: { type, tone, note?, ...dati del tipo } (content/v2/subservices.js,
// content/v2/home.js). Toni: bosco, grano, vino, olio, terra, notte.

const step = (i) => ({ '--sd': `${150 + i * 260}ms` });

export function Window({ title, children, className = '' }) {
  return (
    <div className={cx('overflow-hidden rounded-v2-card bg-agria-white text-agria-graphite shadow-v2-pop', className)}>
      <div className="flex items-center gap-2 border-b border-agria-border px-4 py-2.5">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-agria-green-bright" />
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
      <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-v2-tile bg-agria-green-bright text-agria-ink">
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
          <li key={from} className="v2-step grid grid-cols-[1fr_auto_6rem] items-center gap-3 px-4 py-3 font-agria-mono text-[0.8125rem]" style={step(i)}>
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
        <span className="mt-6 inline-flex rounded-v2-btn bg-agria-green-bright px-5 py-2.5 text-[0.9375rem] font-medium text-agria-ink">{scene.button}</span>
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
            <li key={row} className="v2-step flex items-center justify-between gap-3 px-4 py-3 text-[0.9375rem]" style={step(i + 2)}>
              {row}
              <span className="text-agria-green-dark">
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
    <Window title="Il vostro negozio">
      <div className="grid gap-5 p-5 sm:grid-cols-[0.8fr_1fr] sm:p-6">
        <div aria-hidden="true" className="v2-step flex min-h-[150px] items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark" style={step(0)}>
          <Icon name="olive" size={72} strokeWidth={1} />
        </div>
        <div className="v2-step pb-4" style={step(1)}>
          <p className="text-lg font-medium leading-snug">{scene.product}</p>
          <p className="mt-1 text-sm text-agria-grey">{scene.detail}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {scene.options.map((option) => (
              <li key={option} className={cx('rounded-v2-btn border px-3 py-1.5 text-sm', option === '3 litri' ? 'border-agria-green-dark font-medium text-agria-green-dark' : 'border-agria-border text-agria-grey')}>
                {option}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-flex w-full justify-center rounded-v2-btn bg-agria-green-bright px-5 py-2.5 text-[0.9375rem] font-medium text-agria-ink">{scene.button}</span>
        </div>
      </div>
    </Window>
  ),
  // elenco di un gestionale
  table: ({ scene }) => (
    <Window title={scene.title}>
      <table className="w-full table-fixed text-left text-[0.875rem] leading-snug sm:text-[0.9375rem]">
        <thead>
          <tr className="font-agria-mono text-[11px] uppercase tracking-[0.04em] text-agria-grey">
            {scene.columns.map((column) => (
              <th key={column} scope="col" className="px-3 pb-1.5 pt-3 font-normal sm:px-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scene.rows.map((row, i) => (
            <tr key={row[0]} className="v2-step border-t border-agria-border align-top" style={step(i)}>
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
          <li key={name} className="v2-step px-5 py-3.5" style={step(i)}>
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
          <Bubble key={message.text} me={message.me} className="v2-step" style={step(i * 2)}>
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
        <p className="v2-step flex items-start gap-3 rounded-[12px] border border-agria-border px-3.5 py-3 text-[0.9375rem] leading-snug" style={step(0)}>
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-agria-green-dark">
            <Icon name="search" size={18} />
          </span>
          {scene.query}
        </p>
        <p className="v2-step text-base leading-relaxed" style={step(1)}>{scene.answer}</p>
        <p className="v2-step inline-flex items-center gap-2 rounded-v2-btn bg-agria-offwhite px-3 py-1.5 font-agria-mono text-[0.8125rem] text-agria-green-dark" style={step(2)}>
          <Icon name="web" size={16} />
          {scene.source}
        </p>
      </div>
    </Window>
  ),
  // passaggi in ordine
  flow: ({ scene }) => (
    <ol className="space-y-2.5">
      {scene.steps.map((item, i) => (
        <li
          key={item.title}
          style={step(i)}
          className={cx('v2-step flex items-center gap-3.5 rounded-v2-card p-3.5 shadow-v2-pop', item.human ? 'bg-agria-green-bright text-agria-ink' : 'bg-agria-white text-agria-graphite')}
        >
          <span aria-hidden="true" className={cx('inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile', item.human ? 'bg-agria-ink text-agria-green-bright' : 'bg-agria-offwhite text-agria-green-dark')}>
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
  return (
    <figure data-view className={cx('v2-scene flex flex-col justify-center rounded-v2-panel', `v2-tone-${scene.tone}`, compact ? 'p-5 sm:p-7' : 'px-5 py-8 sm:p-10', className)}>
      <Filari />
      <div className="mx-auto w-full max-w-[460px]">
        <Type scene={scene} />
        <Note note={scene.note || scene.card} i={count + 1} />
      </div>
      {caption && <figcaption className="mt-5 text-center font-agria-mono text-[11px] uppercase tracking-[0.06em] text-agria-white">Esempio illustrativo</figcaption>}
    </figure>
  );
}
