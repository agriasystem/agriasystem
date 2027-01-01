'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ALLERGENS, COURSES, DISHES, GUEST, LANGS, page } from '@/content/v2/demoMenu';

// Menu dimostrativo: un solo elenco di piatti (stato in memoria, niente dati
// raccolti) letto da tre viste: pannello del titolare, menu del cliente, foglio
// da stampare. Su telefono si passa da una all'altra, da lg si vedono insieme.
const KEYS = Object.keys(ALLERGENS);
const START = Object.fromEntries(DISHES.map((d) => [d.id, { allergens: d.allergens, soldOut: false }]));
const euro = (n) => `${n} €`;

const Icona = ({ name, className = 'h-7 w-7' }) => (
  <svg aria-hidden="true" className={`shrink-0 ${className}`}>
    <use href={`/demo/allergeni.svg#${name}`} />
  </svg>
);

const Switch = ({ on, onChange, label, hint, icon }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    onClick={onChange}
    className="flex min-h-[52px] w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark"
  >
    {icon && <Icona name={icon} />}
    <span className="min-w-0 flex-1 text-base leading-tight">
      {label}
      {hint && <span className="mt-0.5 block text-sm text-agria-grey">{hint}</span>}
    </span>
    <span aria-hidden="true" className={`relative h-[30px] w-[52px] shrink-0 rounded-full transition-colors duration-200 ${on ? 'bg-agria-green-dark' : 'bg-[#c9d0ca]'}`}>
      <span className={`absolute left-[3px] top-[3px] h-6 w-6 rounded-full bg-white shadow transition-transform duration-200 ${on ? 'translate-x-[22px]' : ''}`} />
    </span>
  </button>
);

function Guest({ state }) {
  const [lang, setLang] = useState(0);
  const [avoid, setAvoid] = useState([]);
  const visible = DISHES.filter((d) => !state[d.id].allergens.some((a) => avoid.includes(a)));
  const hidden = DISHES.length - visible.length;
  const toggle = (a) => setAvoid((list) => (list.includes(a) ? list.filter((x) => x !== a) : [...list, a]));
  return (
    <div lang={LANGS[lang].code}>
      <div className="flex items-start justify-between gap-3 bg-agria-ink px-5 pb-5 pt-5 text-white">
        <p className="text-[1.35rem] font-medium leading-tight tracking-[-0.02em]">{page.guest.restaurant}</p>
        <div className="flex shrink-0 gap-0.5" role="group" aria-label="Lingua">
          {LANGS.map((l, i) => (
            <button
              key={l.code}
              type="button"
              aria-pressed={i === lang}
              aria-label={l.name}
              onClick={() => setLang(i)}
              className={`h-9 w-9 rounded-lg text-[0.8125rem] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright ${i === lang ? 'bg-agria-green-bright text-agria-ink' : 'text-white/75'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <div className="border-b border-agria-border bg-agria-offwhite px-5 py-4">
        <p className="text-[0.9375rem] font-medium">{GUEST.avoid[lang]}</p>
        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
          {KEYS.map((a) => {
            const on = avoid.includes(a);
            return (
              <button
                key={a}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(a)}
                className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-3 text-[0.9375rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark ${on ? 'border-[#b51d13] bg-[#fde0dc] text-[#8f160e]' : 'border-agria-border bg-white'}`}
              >
                <Icona name={a} className="h-6 w-6" />
                {ALLERGENS[a][lang]}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-2 min-h-[1.25rem] text-sm text-agria-grey">
          {hidden > 0 && `${hidden} ${GUEST.hidden[lang]}`}
        </p>
      </div>
      <div className="px-5 pb-6">
        {visible.length === 0 && <p className="py-8 text-base">{GUEST.empty[lang]}</p>}
        {COURSES.map((course, c) => {
          const list = visible.filter((d) => d.course === c);
          if (!list.length) return null;
          return (
            <section key={course[0]} className="pt-6">
              <h3 className="text-sm font-medium text-agria-green-dark">{course[lang]}</h3>
              <ul>
                {list.map((d) => {
                  const { allergens, soldOut } = state[d.id];
                  return (
                    <li key={d.id} className="border-b border-agria-border py-3.5 last:border-0">
                      <p className={`flex items-baseline justify-between gap-4 text-[1.0625rem] font-medium leading-snug ${soldOut ? 'text-agria-grey' : ''}`}>
                        <span className={soldOut ? 'line-through' : ''}>{d.name[lang]}</span>
                        <span className="shrink-0 tabular-nums">{soldOut ? GUEST.soldOut[lang] : euro(d.price)}</span>
                      </p>
                      {allergens.length ? (
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-agria-grey">
                          <span className="sr-only">{GUEST.contains[lang]}: </span>
                          {allergens.map((a) => (
                            <span key={a} className="inline-flex items-center gap-1">
                              <Icona name={a} className="h-5 w-5" />
                              {ALLERGENS[a][lang]}
                            </span>
                          ))}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-sm text-agria-grey">{GUEST.none[lang]}</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Owner({ state, setState, changed, reset }) {
  const [id, setId] = useState('ragu');
  const dish = state[id];
  const update = (patch) => setState((s) => ({ ...s, [id]: { ...s[id], ...patch } }));
  const flip = (a) => update({ allergens: dish.allergens.includes(a) ? dish.allergens.filter((x) => x !== a) : KEYS.filter((k) => k === a || dish.allergens.includes(k)) });
  // prima gli allergeni già nel piatto, così il sedano è subito a portata di dito
  const order = useMemo(() => {
    const base = START[id].allergens;
    return [...base, ...KEYS.filter((k) => !base.includes(k))];
  }, [id]);
  const o = page.owner;
  return (
    <div className="px-4 pb-5 pt-5 sm:px-5">
      <label htmlFor="piatto" className="block text-sm text-agria-grey">
        {o.pick}
      </label>
      <select
        id="piatto"
        value={id}
        onChange={(e) => setId(e.target.value)}
        className="mt-1.5 h-12 w-full rounded-xl border border-agria-border bg-white px-3 text-[1.0625rem] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark"
      >
        {DISHES.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name[0]}
          </option>
        ))}
      </select>
      <div className="mt-4 rounded-xl bg-agria-offwhite px-2 py-1">
        <Switch on={dish.soldOut} onChange={() => update({ soldOut: !dish.soldOut })} label={o.soldOut} hint={o.soldOutHint} />
      </div>
      <p className="mt-5 text-sm text-agria-grey">{o.toggles}</p>
      <div className="mt-1 grid sm:grid-cols-2 sm:gap-x-4">
        {order.map((a) => (
          <Switch key={a} icon={a} on={dish.allergens.includes(a)} onChange={() => flip(a)} label={ALLERGENS[a][0]} />
        ))}
      </div>
      <div className="mt-4 flex min-h-[48px] items-center justify-between gap-3">
        <p aria-live="polite" className={`text-[0.9375rem] font-medium text-agria-green-dark transition-opacity ${changed ? 'opacity-100' : 'opacity-0'}`}>
          {changed ? o.saved : ''}
        </p>
        {changed && (
          <button type="button" onClick={reset} className="min-h-[44px] text-[0.9375rem] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark">
            {o.reset}
          </button>
        )}
      </div>
    </div>
  );
}

function Sheet({ state }) {
  const s = page.sheet;
  return (
    <div>
      <p className="max-w-[62ch] text-base leading-relaxed text-agria-grey print:hidden">{s.text}</p>
      <div className="mt-5 rounded-2xl border border-agria-border bg-white p-4 sm:p-6 print:mt-0 print:border-0 print:p-0">
        <p className="text-lg font-medium tracking-[-0.01em]">{page.guest.restaurant}, allergeni piatto per piatto</p>
        <ul className="mt-3">
          {DISHES.map((d) => (
            <li key={d.id} className="grid gap-1 border-t border-agria-border py-3 sm:grid-cols-[minmax(0,17rem)_1fr] sm:gap-6 print:grid-cols-[17rem_1fr]">
              <span className="font-medium leading-snug">{d.name[0]}</span>
              <span className="leading-snug">{state[d.id].allergens.map((a) => ALLERGENS[a][0]).join(', ') || GUEST.none[0]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-agria-border pt-3 text-sm text-agria-grey">{s.disclaimer}</p>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
        <button type="button" onClick={() => window.print()} className="v2-btn v2-btn-dark">
          {s.print}
        </button>
        <p className="text-sm text-agria-grey">{s.law}</p>
      </div>
    </div>
  );
}

export default function MenuDemo() {
  const [state, setState] = useState(START);
  const [view, setView] = useState('owner');
  const changed = JSON.stringify(state) !== JSON.stringify(START);
  // cambia vista e riporta in alto, altrimenti su telefono si resta a metà pagina
  const go = (v) => {
    setView(v);
    const top = document.getElementById('viste').getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > top) window.scrollTo({ top });
  };
  const show = (v) => (view === v ? '' : 'hidden lg:block');
  return (
    <>
      <div id="viste" />
      <div role="tablist" aria-label="Viste del menu" className="sticky top-0 z-20 -mx-5 grid grid-cols-3 gap-1 border-b border-agria-border bg-white/95 px-5 py-2 backdrop-blur lg:hidden print:hidden">
        {Object.entries(page.tabs).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`tab-${key}`}
            aria-selected={view === key}
            aria-controls={`vista-${key}`}
            onClick={() => go(key)}
            className={`relative min-h-[44px] rounded-xl text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark ${view === key ? 'bg-agria-ink text-white' : 'text-agria-graphite'}`}
          >
            {label}
            {changed && key !== 'owner' && view !== key && <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-agria-green" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12 print:block">
        <section id="vista-owner" aria-labelledby="titolo-owner" className={`${show('owner')} print:hidden`}>
          <h2 id="titolo-owner" className="mb-3 hidden text-lg font-medium lg:block">{page.owner.title}</h2>
          <div className="overflow-hidden rounded-2xl border border-agria-border bg-white">
            <Owner state={state} setState={setState} changed={changed} reset={() => setState(START)} />
          </div>
          {changed && (
            <button type="button" onClick={() => go('guest')} className="v2-btn v2-btn-primary mt-4 w-full lg:hidden">
              Guardate il menu del cliente
            </button>
          )}
        </section>
        <section id="vista-guest" aria-labelledby="titolo-guest" className={`${show('guest')} print:hidden`}>
          <h2 id="titolo-guest" className="mb-3 hidden text-lg font-medium lg:block">{page.guest.title}</h2>
          <div className="overflow-hidden rounded-2xl border border-agria-border bg-white lg:max-h-[58rem] lg:overflow-y-auto lg:rounded-[2rem] lg:border-[7px] lg:border-agria-ink">
            <Guest state={state} />
          </div>
        </section>
      </div>
      <section id="vista-sheet" aria-labelledby="titolo-sheet" className={`${show('sheet')} mt-5 lg:mt-16 print:!block`}>
        <h2 id="titolo-sheet" className="mb-3 hidden text-lg font-medium lg:block print:hidden">{page.sheet.title}</h2>
        <Sheet state={state} />
      </section>
      <section className="mt-12 rounded-2xl bg-agria-ink px-5 py-8 text-white sm:px-8 lg:mt-20 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-10 print:hidden">
        <div>
          <h2 className="max-w-[22ch] text-[1.6rem] font-medium leading-[1.15] tracking-[-0.025em] lg:text-[2rem]">{page.cta.title}</h2>
          <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-white/75">{page.cta.text}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
          <Link href={page.cta.primary.href} className="v2-btn v2-btn-primary">{page.cta.primary.label}</Link>
          <Link href={page.cta.secondary.href} className="inline-flex min-h-[44px] items-center px-2 underline underline-offset-4">{page.cta.secondary.label}</Link>
        </div>
      </section>
    </>
  );
}
