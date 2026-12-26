'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { Browser, Phone } from '@/components/agria/service/screens/ScreenFrame';

// Tour di un progetto (pagina /progetti, Prompt 36): schermate vere del sito
// del cliente dentro una cornice (computer o telefono) e punti numerati.
// - Da lg: cornice a sinistra (interruttore computer / telefono), punti a
//   destra; sotto lg: cornice del telefono, punti in una fila che scorre e il
//   testo del punto sotto.
// - Parte fermo sul punto 1. Scegliendo un punto la schermata nuova sale (o
//   scende) al posto della vecchia, come una pagina che scorre, e il punto
//   numerato si accende sulla zona giusta. Con prefers-reduced-motion si salta
//   al punto senza animazione. Nessuno scorrimento automatico.
// - I punti sono pulsanti veri (aria-pressed); il cambio si annuncia in una
//   regione aria-live. Le cornici hanno le proporzioni riservate (CLS 0).
// - Le immagini si caricano quando servono: la schermata attiva e la successiva
//   della cornice visibile.

const MOVE_MS = 900;
const EASE = 'cubic-bezier(0.33, 0.8, 0.3, 1)';
const RATIO = { desktop: '1440 / 900', mobile: '390 / 844' };
const SIZES = {
  desktop: '(min-width: 1024px) 58vw, 100vw',
  mobile: '(min-width: 1024px) 330px, 300px',
};

function useMedia(query, initial = false) {
  const [match, setMatch] = useState(initial);
  useEffect(() => {
    const m = window.matchMedia(query);
    const update = () => setMatch(m.matches);
    update();
    m.addEventListener('change', update);
    return () => m.removeEventListener('change', update);
  }, [query]);
  return match;
}

// pannello di amministrazione ricostruito (il vero è privato): piatti, prezzi,
// interruttore «esaurito», lingue. Solo illustrazione: per i lettori di
// schermo parla il testo del punto.
function Panel({ panel, framed, note }) {
  const card = (
    <div className="flex h-full w-full flex-col bg-agria-white font-agria-sans text-agria-graphite">
      <div className="flex items-center justify-between border-b border-agria-border px-4 py-3">
        <span className="text-[13px] font-medium">{panel.title}</span>
        <span className="rounded-full bg-agria-green-dark/10 px-2 py-0.5 text-[9.5px] text-agria-green-dark">{panel.status}</span>
      </div>
      <div className="flex gap-1.5 px-4 pt-3">
        {panel.languages.map((lang, i) => (
          <span
            key={lang}
            className={`rounded-full border px-2 py-0.5 text-[9.5px] ${i === 0 ? 'border-[#b3122b] bg-[#b3122b] text-white' : 'border-agria-border text-agria-grey'}`}
          >
            {lang}
          </span>
        ))}
      </div>
      <p className="px-4 pt-4 text-[10px] uppercase tracking-[0.14em] text-agria-grey">{panel.section}</p>
      <ul className="flex flex-col px-4 pt-1">
        {panel.items.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-3 border-b border-agria-border py-2">
            <span className="min-w-0">
              <span className={`block text-[11.5px] leading-tight ${item.soldOut ? 'text-agria-grey line-through' : ''}`}>{item.name}</span>
              <span className="text-[10.5px] text-agria-grey">{item.price}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-[9.5px] text-agria-grey">
              {panel.soldOutLabel}
              <span className={`relative h-4 w-7 rounded-full ${item.soldOut ? 'bg-[#b3122b]' : 'bg-agria-border'}`}>
                <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white ${item.soldOut ? 'left-3.5' : 'left-0.5'}`} />
              </span>
            </span>
          </li>
        ))}
      </ul>
      {/* nella cornice del computer il fondo non ci sta: la riga illustrativa è sotto la cornice */}
      {!framed && (
        <div className="mt-auto px-4 pb-4 pt-3">
          <span className="block rounded-full bg-[#b3122b] py-2 text-center text-[11.5px] font-medium text-white">{panel.save}</span>
          <span className="mt-2 block text-center text-[9px] text-agria-grey">{note}</span>
        </div>
      )}
    </div>
  );
  if (!framed)
    return (
      <div className="absolute inset-0" aria-hidden="true">
        {card}
      </div>
    );
  // nella cornice del computer: il pannello del telefono al centro
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-agria-offwhite" aria-hidden="true">
      <div className="h-[90%] overflow-hidden rounded-[18px] border border-agria-border shadow-sm" style={{ aspectRatio: '4 / 5' }}>
        {card}
      </div>
    </div>
  );
}

function Slide({ point, device, panel, note, eager, style, inert }) {
  const view = point[device];
  return (
    <div className="absolute inset-0 bg-agria-offwhite" style={style} aria-hidden={inert || undefined}>
      {point.illustrative ? (
        <Panel panel={panel} framed={device === 'desktop'} note={note} />
      ) : (
        <Image src={view.src} alt={inert ? '' : view.alt} fill sizes={SIZES[device]} loading={eager ? 'eager' : 'lazy'} className="object-cover object-top" />
      )}
    </div>
  );
}

// la schermata: il punto attivo, la sua uscita animata e il precaricamento del successivo
function Screen({ points, device, active, panel, note, reduced, visible }) {
  const [view, setView] = useState({
    shown: active,
    leaving: null,
    dir: 1,
    phase: 'idle',
  });
  const shownRef = useRef(active);

  useEffect(() => {
    const from = shownRef.current;
    if (active === from) return undefined;
    shownRef.current = active;
    const dir = active > from ? 1 : -1;
    if (reduced) {
      setView({ shown: active, leaving: null, dir, phase: 'idle' });
      return undefined;
    }
    setView({ shown: active, leaving: from, dir, phase: 'start' });
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setView((v) => ({ ...v, phase: 'run' })));
    });
    const done = setTimeout(() => setView((v) => ({ ...v, leaving: null, phase: 'idle' })), MOVE_MS + 60);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(done);
    };
  }, [active, reduced]);

  const moving = view.phase !== 'idle';
  const transition = view.phase === 'run' ? `transform ${MOVE_MS}ms ${EASE}` : 'none';
  const enter = view.phase === 'start' ? `translateY(${view.dir * 100}%)` : 'translateY(0)';
  const exit = view.phase === 'start' ? 'translateY(0)' : `translateY(${-view.dir * 100}%)`;
  const point = points[view.shown];
  const dot = point.illustrative ? null : point[device].dot;
  const next = points[view.shown + 1];

  return (
    <div className="relative w-full overflow-hidden bg-agria-offwhite" style={{ aspectRatio: RATIO[device] }}>
      {view.leaving !== null && <Slide point={points[view.leaving]} device={device} panel={panel} note={note} style={{ transform: exit, transition }} inert />}
      <Slide point={point} device={device} panel={panel} note={note} eager={visible} style={{ transform: enter, transition }} />
      {/* precaricamento della schermata successiva, fuori vista */}
      {visible && next && !next.illustrative && (
        <div className="pointer-events-none absolute inset-0 opacity-0" aria-hidden="true">
          <Image src={next[device].src} alt="" fill sizes={SIZES[device]} loading="eager" className="object-cover object-top" />
        </div>
      )}
      {dot && (
        <span
          aria-hidden="true"
          className="absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-agria-green-dark font-agria-sans text-sm font-medium text-agria-white shadow-[0_0_0_4px_rgb(255_255_255/0.85),0_6px_18px_rgb(0_0_0/0.25)]"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            opacity: moving ? 0 : 1,
            transition: reduced ? 'none' : `opacity 350ms ease ${moving ? 0 : 120}ms`,
          }}
        >
          {view.shown + 1}
        </span>
      )}
    </div>
  );
}

export default function ProjectTour({ project, labels }) {
  const baseId = useId();
  const { points } = project;
  const [active, setActive] = useState(0);
  const [device, setDevice] = useState('desktop');
  const [announce, setAnnounce] = useState('');
  const wide = useMedia('(min-width: 1024px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const chipRefs = useRef([]);
  const touched = useRef(false);

  const go = (index) => {
    if (index === active) return;
    touched.current = true;
    setActive(index);
    const p = points[index];
    setAnnounce(`Punto ${index + 1} di ${points.length}: ${p.title} ${p.text}`);
  };

  // su telefono il punto scelto resta visibile nella fila
  useEffect(() => {
    if (!touched.current) return;
    chipRefs.current[active]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [active, reduced]);

  const showDesktop = wide && device === 'desktop';
  const current = points[active];
  const textId = (i) => `${baseId}-testo-${i}`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-[clamp(28px,4vw,56px)]">
      <div className="min-w-0">
        {/* interruttore computer / telefono, da lg */}
        <div
          role="group"
          aria-label={labels.devicesLabel}
          className="mb-4 hidden gap-1 rounded-full border border-agria-border bg-agria-white p-1 lg:inline-flex"
        >
          {['desktop', 'mobile'].map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={device === d}
              onClick={() => setDevice(d)}
              className={`min-h-[44px] rounded-full px-4 py-1.5 font-agria-sans text-agria-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark motion-reduce:transition-none ${
                device === d ? 'bg-agria-graphite text-agria-white' : 'text-agria-grey hover:text-agria-graphite'
              }`}
            >
              {labels.devices[d]}
            </button>
          ))}
        </div>
        <div className={device === 'desktop' ? 'hidden lg:block' : 'hidden'}>
          <Browser url={project.domain}>
            <Screen points={points} device="desktop" active={active} panel={project.panel} note={labels.illustrative} reduced={reduced} visible={showDesktop} />
          </Browser>
        </div>
        <div className={device === 'desktop' ? 'lg:hidden' : ''}>
          <div className="mx-auto w-full max-w-[300px] lg:max-w-[330px]">
            <Phone time="9:41">
              <Screen
                points={points}
                device="mobile"
                active={active}
                panel={project.panel}
                note={labels.illustrative}
                reduced={reduced}
                visible={!showDesktop}
              />
            </Phone>
          </div>
        </div>
        {current.illustrative && <p className="mt-3 text-center font-agria-sans text-agria-sm text-agria-grey lg:text-left">{labels.illustrative}</p>}
      </div>

      {/* punti: elenco con la spiegazione, da lg */}
      <ol aria-label={labels.pointsLabel} className="hidden flex-col lg:flex">
        {points.map((point, i) => {
          const on = i === active;
          return (
            <li key={point.key} className="border-t border-agria-border first:border-t-0">
              <button
                type="button"
                aria-pressed={on}
                aria-controls={textId(i)}
                onClick={() => go(i)}
                className="group flex w-full items-center gap-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-agria-sans text-sm font-medium transition-colors motion-reduce:transition-none ${
                    on
                      ? 'bg-agria-green-dark text-agria-white'
                      : 'border border-agria-border bg-agria-white text-agria-graphite group-hover:border-agria-green-dark'
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={`font-agria-sans text-agria-body ${on ? 'font-medium text-agria-graphite' : 'text-agria-grey group-hover:text-agria-graphite'}`}
                >
                  {point.title}
                </span>
              </button>
              <div id={textId(i)} hidden={!on} className="pb-4 pl-12">
                <p className="font-agria-sans text-agria-md text-agria-grey">{point.text}</p>
                {point.illustrative && <p className="mt-2 font-agria-sans text-agria-sm text-agria-grey">{labels.illustrative}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      {/* punti sotto lg: fila che scorre e testo del punto */}
      <div className="min-w-0 lg:hidden">
        <ol aria-label={labels.pointsLabel} className="v2-swipe v2-noscroll -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 sm:-mx-1 sm:scroll-px-1 sm:px-1">
          {points.map((point, i) => {
            const on = i === active;
            return (
              <li key={point.key} className="shrink-0 snap-start">
                <button
                  ref={(el) => {
                    chipRefs.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={on}
                  onClick={() => go(i)}
                  className={`v2-press flex min-h-[44px] items-center gap-2 rounded-full border py-1.5 pl-2 pr-4 font-agria-sans text-agria-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark ${
                    on ? 'border-agria-green-dark bg-agria-green-dark text-agria-white' : 'border-agria-border bg-agria-white text-agria-graphite'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-medium ${on ? 'bg-agria-white text-agria-green-dark' : 'bg-agria-offwhite'}`}
                  >
                    {i + 1}
                  </span>
                  {point.title.replace(/\.$/, '')}
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 rounded-agria-card border border-agria-border bg-agria-white p-5">
          <p className="font-agria-sans text-agria-body font-medium text-agria-graphite">
            {active + 1}. {current.title}
          </p>
          <p className="mt-1.5 font-agria-sans text-agria-md text-agria-grey">{current.text}</p>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
