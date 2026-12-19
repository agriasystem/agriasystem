'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Icon from '../Icon';

// Demo animata dell'assistente (Prompt 38, punto 7.1): sei passi che si
// accendono in sequenza. Nessuna chiamata a modelli AI: è un'animazione.
// active: -1 fermo (tutti i passi visibili, come senza JavaScript), poi 0..5.
// Con prefers-reduced-motion i passi restano tutti visibili.
const STEP_MS = 1500;

export function DemoSteps({ steps, active = -1 }) {
  return (
    <ol className="grid gap-2 sm:grid-cols-2">
      {steps.map((step, i) => {
        const on = active === -1 || i <= active;
        const current = active === i;
        return (
          <li
            key={step.title}
            className={`flex gap-3 rounded-v2-tile border p-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] ${
              step.human ? 'border-agria-green-bright/60 bg-agria-green-bright/10' : 'border-agria-white/10 bg-agria-white/[0.04]'
            } ${on ? 'opacity-100' : 'translate-y-1 opacity-30'}`}
          >
            <span
              aria-hidden="true"
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile transition-colors duration-300 ${
                current || (active === -1 && step.human) ? 'bg-agria-green-bright text-agria-ink' : 'bg-agria-white/10 text-agria-green-bright'
              }`}
            >
              <Icon name={step.icon} size={20} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2 font-agria-mono text-[11px] uppercase tracking-[0.08em] text-agria-white/50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mt-0.5 block text-base font-medium leading-snug text-agria-white">{step.title}</span>
              <span className="mt-1 block text-sm leading-snug text-agria-white/65">{step.text}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function AssistantDemo({ demo }) {
  const baseId = useId();
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(-1);
  const [run, setRun] = useState(0);
  const rootRef = useRef(null);
  const visible = useRef(false);
  const scenario = demo.scenarios[tab];

  // parte quando entra in vista, si ferma fuori vista
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const node = rootRef.current;
    let timer;
    const play = () => {
      clearInterval(timer);
      let i = 0;
      setActive(0);
      timer = setInterval(() => {
        i += 1;
        if (i >= scenario.steps.length) {
          clearInterval(timer);
          return;
        }
        setActive(i);
      }, STEP_MS);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible.current) {
          visible.current = true;
          play();
        } else if (!entry.isIntersecting) {
          clearInterval(timer);
        }
      },
      { threshold: 0.35 }
    );
    if (visible.current) play();
    observer.observe(node);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [tab, run, scenario.steps.length]);

  return (
    <div ref={rootRef}>
      <div role="tablist" aria-label={demo.tabsLabel} className="v2-noscroll -mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
        {demo.scenarios.map((item, i) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`${baseId}-panel`}
            onClick={() => setTab(i)}
            className={`min-h-[44px] shrink-0 rounded-v2-btn px-4 text-[0.9375rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright ${
              tab === i ? 'bg-agria-white text-agria-ink' : 'bg-agria-white/10 text-agria-white hover:bg-agria-white/15'
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${tab}`}>
        <DemoSteps steps={scenario.steps} active={active} />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-agria-white/55">{demo.notice}</p>
        <button
          type="button"
          onClick={() => setRun((value) => value + 1)}
          className="min-h-[44px] rounded-v2-btn px-3 text-sm font-medium text-agria-green-bright underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright"
        >
          {demo.replay}
        </button>
      </div>
    </div>
  );
}
