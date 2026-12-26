'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import { Bubble, Window } from '../Scene';
import { cx } from '../ui';

// Apertura della home: tre scene che si alternano, ognuna racconta un servizio
// con una finestra e le due tessere che ne sono il risultato. Una sola finestra
// bianca per volta, niente che si sovrappone. Le etichette in alto dicono che
// cosa si sta guardando e fermano il giro: chi ne tocca una sceglie lui.
// Tutte e tre stanno nella stessa cella della griglia, quindi l'altezza non
// cambia mai. Testi: content/v2/home.js.
const DURATA = 7000;
const GIRI = 3;

function Chat({ data }) {
  return (
    <Window title={data.title} className="flex flex-1 flex-col">
      <div className="flex-1 space-y-2.5 p-4 sm:p-5">
        <p className="text-center font-agria-mono text-xs text-agria-grey">{data.time}</p>
        {data.messages.map((message, i) => (
          <div key={message.text} className="v2-scena-in" style={{ '--sd': `${180 + i * 620}ms` }}>
            <Bubble me={message.me}>{message.text}</Bubble>
          </div>
        ))}
      </div>
      <div className="mx-4 mb-4 flex items-center justify-between rounded-v2-btn border border-agria-border px-3.5 py-2 text-[0.875rem] text-agria-grey sm:mx-5 sm:mb-5">
        {data.field}
        <span className="text-agria-green-dark">→</span>
      </div>
    </Window>
  );
}

function Tabella({ data }) {
  return (
    <Window title={data.title} className="flex flex-1 flex-col">
      <ul className="flex gap-1.5 px-4 pt-4 text-[0.8125rem] font-medium sm:px-5">
        {data.tabs.map((tab, i) => (
          <li key={tab} className={cx('rounded-v2-btn px-3 py-1.5', i === 0 ? 'bg-agria-ink text-agria-white' : 'bg-agria-offwhite text-agria-grey')}>
            {tab}
          </li>
        ))}
      </ul>
      <ul className="px-4 pb-3 pt-2 sm:px-5 sm:pb-4">
        {data.rows.map(([name, detail, status, ok], i) => (
          <li key={name} className="v2-scena-in flex items-center justify-between gap-3 border-b border-agria-border py-3 last:border-0" style={{ '--sd': `${180 + i * 260}ms` }}>
            <span className="min-w-0">
              <span className="block text-[0.9375rem] font-medium leading-snug">{name}</span>
              <span className="block text-[0.8125rem] leading-snug text-agria-grey">{detail}</span>
            </span>
            <span className={cx('shrink-0 rounded-v2-btn px-2.5 py-1 text-[0.8125rem] font-medium', ok ? 'bg-[#DDF6E4] text-[#1F5A2D]' : 'bg-[#F6E7BF] text-[#5E4308]')}>{status}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}

function Pagina({ data }) {
  return (
    <Window title={data.url} className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center px-5 py-5 sm:px-6">
        <div className="v2-scena-in" style={{ '--sd': '160ms' }}>
          <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-green-dark">{data.eyebrow}</p>
          <p className="mt-2 text-[1.375rem] font-medium leading-tight tracking-[-0.015em] sm:text-[1.625rem]">{data.heading}</p>
        </div>
        <div className="v2-scena-in mt-4 grid grid-cols-2 gap-2" style={{ '--sd': '480ms' }}>
          {data.fields.map(([label, value]) => (
            <span key={label} className="rounded-v2-tile border border-agria-border px-3 py-2">
              <span className="block text-xs text-agria-grey">{label}</span>
              <span className="block text-[0.9375rem] font-medium leading-snug">{value}</span>
            </span>
          ))}
        </div>
        <span className="v2-scena-in mt-3 flex justify-center rounded-v2-btn bg-agria-green-bright px-5 py-2.5 text-[0.9375rem] font-medium text-agria-ink" style={{ '--sd': '800ms' }}>
          {data.button}
        </span>
      </div>
    </Window>
  );
}

const TIPI = { chat: Chat, table: Tabella, page: Pagina };

function Tessera({ item, dark, delay }) {
  return (
    <div className="v2-scena-in flex" style={{ '--sd': `${delay}ms` }}>
      <div className={cx('flex-1 rounded-v2-card p-3.5 shadow-v2-pop sm:p-4', dark ? 'bg-agria-ink text-agria-white' : 'bg-agria-green-bright text-agria-ink')}>
        <span className={dark ? 'text-agria-green-bright' : ''}>
          <Icon name={item.icon} size={20} />
        </span>
        <p className="mt-2 text-[0.9375rem] font-medium leading-snug">{item.title}</p>
        <p className={cx('mt-0.5 text-sm leading-snug', dark ? 'text-agria-white/75' : 'text-agria-ink/80')}>{item.text}</p>
      </div>
    </div>
  );
}

export default function HeroScene({ scenes, caption, label }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [paused, setPaused] = useState(false);
  const turns = useRef(0);
  const root = useRef(null);

  // il giro parte solo se il movimento è gradito e la scena è sullo schermo
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setAuto(true);
    const observer = new IntersectionObserver(([entry]) => setPaused(!entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || paused) return undefined;
    const timer = setTimeout(() => {
      turns.current += 1;
      if (turns.current >= scenes.length * GIRI) setAuto(false);
      setActive((current) => (current + 1) % scenes.length);
    }, DURATA);
    return () => clearTimeout(timer);
  }, [active, auto, paused, scenes.length]);

  const choose = useCallback((index) => {
    setAuto(false);
    setActive(index);
  }, []);

  const onKey = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + scenes.length) % scenes.length;
    choose(next);
    event.currentTarget.children[next]?.focus();
  };

  return (
    <figure ref={root} className="relative mx-auto w-full max-w-[520px] lg:mr-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className="mb-4 flex gap-1.5 sm:gap-2">
        {scenes.map((scene, i) => {
          const on = i === active;
          return (
            <button
              key={scene.key}
              type="button"
              role="tab"
              id={`scena-${scene.key}`}
              aria-selected={on}
              aria-controls={`scena-${scene.key}-pannello`}
              tabIndex={on ? 0 : -1}
              onClick={() => choose(i)}
              className={cx(
                'v2-focus-dark relative flex min-h-[44px] flex-1 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-v2-btn border px-1.5 text-[0.8125rem] font-medium leading-tight transition-colors sm:px-4 sm:text-[0.9375rem]',
                on ? 'border-white/40 bg-white/15 text-agria-white' : 'border-white/20 text-agria-white/75 hover:border-white/40 hover:text-agria-white'
              )}
            >
              <span aria-hidden="true" className="max-[400px]:hidden">
                <Icon name={scene.icon} size={18} />
              </span>
              {scene.tab}
              {on && auto && <span aria-hidden="true" className="v2-scena-tempo" data-paused={paused ? '' : undefined} style={{ '--d': `${DURATA}ms` }} />}
            </button>
          );
        })}
      </div>
      <div className="grid">
        {scenes.map((scene, i) => {
          const Tipo = TIPI[scene.type];
          const on = i === active;
          return (
            <div
              key={scene.key}
              role="tabpanel"
              id={`scena-${scene.key}-pannello`}
              aria-labelledby={`scena-${scene.key}`}
              aria-hidden={on ? undefined : true}
              data-on={on ? '' : undefined}
              className="v2-scena col-start-1 row-start-1 flex flex-col"
            >
              <p className="sr-only">{scene.alt}</p>
              <div aria-hidden="true" className="flex flex-1 flex-col">
                <Tipo data={scene} />
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Tessera item={scene.results[0]} delay={scene.type === 'chat' ? 1500 : 1150} />
                  <Tessera item={scene.results[1]} dark delay={scene.type === 'chat' ? 1850 : 1450} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-5 font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-white/80">{caption}</figcaption>
    </figure>
  );
}
