'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';

// Prova dell'assistente (#assistente): il visitatore sceglie l'attività e tocca
// una domanda. Domande e risposte sono scritte (content/v2/home.js): nessuna
// chiamata a modelli AI, nessun dato raccolto. All'apertura è già visibile la
// prima domanda, anche senza JavaScript.
const TYPING_MS = 750;

const Message = ({ me, lang, children }) => (
  <p
    lang={lang}
    className={`w-fit max-w-[86%] rounded-[12px] px-3.5 py-2.5 text-[0.9375rem] leading-snug sm:text-base ${
      me ? 'ml-auto rounded-br-[3px] bg-agria-green-dark text-agria-white' : 'rounded-bl-[3px] bg-agria-offwhite text-agria-graphite'
    }`}
  >
    {children}
  </p>
);

export default function AssistantPlayground({ demo }) {
  const [tab, setTab] = useState(0);
  const [asked, setAsked] = useState([0]);
  const [typing, setTyping] = useState(false);
  const timer = useRef(null);
  const logRef = useRef(null);
  const touched = useRef(false);
  const tabs = useRef([]);
  const scenario = demo.scenarios[tab];
  const latest = scenario.questions[asked[asked.length - (typing ? 2 : 1)]];
  const card = latest?.card;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!touched.current) return;
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [asked, typing]);

  const select = (i) => {
    clearTimeout(timer.current);
    setTyping(false);
    setTab(i);
    setAsked([0]);
    logRef.current?.scrollTo({ top: 0 });
  };
  const ask = (i) => {
    if (typing) return;
    touched.current = true;
    setAsked((list) => [...list, i]);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), TYPING_MS);
  };
  const onKey = (event) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = (tab + move + demo.scenarios.length) % demo.scenarios.length;
    select(next);
    tabs.current[next]?.focus();
  };
  const left = scenario.questions.map((item, i) => [item, i]).filter(([, i]) => !asked.includes(i));

  return (
    <div className="min-w-0">
      <div role="tablist" aria-label={demo.tabsLabel} onKeyDown={onKey} className="v2-swipe v2-noscroll -mx-5 mb-3 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-1 sm:px-1">
        {demo.scenarios.map((item, i) => (
          <button
            key={item.key}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`prova-tab-${item.key}`}
            aria-selected={tab === i}
            aria-controls="prova-pannello"
            tabIndex={tab === i ? 0 : -1}
            onClick={() => select(i)}
            className={`min-h-[44px] shrink-0 rounded-v2-btn px-4 text-[0.9375rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright ${
              tab === i ? 'bg-agria-white text-agria-ink' : 'bg-agria-white/10 text-agria-white hover:bg-agria-white/[0.18]'
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="prova-pannello" aria-labelledby={`prova-tab-${scenario.key}`} className="overflow-hidden rounded-v2-card bg-agria-white text-agria-graphite">
        <div className="flex min-h-[48px] items-center justify-between gap-3 border-b border-agria-border px-4">
          <span className="flex items-center gap-2 text-[0.9375rem] font-medium">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-agria-green-bright" />
            {scenario.name}
          </span>
          {asked.length > 1 && (
            <button type="button" onClick={() => select(tab)} className="v2-focus min-h-[44px] rounded-sm text-sm font-medium text-agria-green-dark underline-offset-4 hover:underline">
              {demo.restart}
            </button>
          )}
        </div>
        <div ref={logRef} role="log" aria-live="polite" tabIndex={0} aria-label={scenario.name} className="v2-focus h-[330px] space-y-2.5 overflow-y-auto overscroll-contain p-4">
          <Message>{scenario.welcome}</Message>
          {asked.map((index, i) => {
            const item = scenario.questions[index];
            const waiting = typing && i === asked.length - 1;
            return (
              <div key={item.q} className="space-y-2.5">
                <Message me lang={item.lang}>
                  {item.q}
                </Message>
                {waiting ? (
                  <p className="inline-flex gap-1 rounded-[12px] rounded-bl-[3px] bg-agria-offwhite px-4 py-3.5">
                    <span className="sr-only">{demo.typing}</span>
                    {[0, 1, 2].map((dot) => (
                      <span key={dot} aria-hidden="true" style={{ animationDelay: `${dot * 140}ms` }} className="h-1.5 w-1.5 rounded-full bg-agria-grey motion-safe:animate-pulse" />
                    ))}
                  </p>
                ) : (
                  <Message lang={item.lang}>{item.a}</Message>
                )}
              </div>
            );
          })}
        </div>
        <div className="min-h-[132px] border-t border-agria-border p-4">
          <p className="v2-label">{demo.askLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {left.map(([item, i]) => (
              <li key={item.q}>
                <button
                  type="button"
                  lang={item.lang}
                  onClick={() => ask(i)}
                  className="v2-focus min-h-[44px] rounded-v2-btn border border-agria-border px-3.5 text-left text-[0.9375rem] font-medium transition-colors hover:border-agria-green-dark hover:text-agria-green-dark"
                >
                  {item.q}
                </button>
              </li>
            ))}
            {!left.length && (
              <li>
                <button type="button" onClick={() => select((tab + 1) % demo.scenarios.length)} className="v2-focus min-h-[44px] rounded-v2-btn border border-agria-border px-3.5 text-[0.9375rem] font-medium transition-colors hover:border-agria-green-dark hover:text-agria-green-dark">
                  {demo.scenarios[(tab + 1) % demo.scenarios.length].tab} →
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="mt-3 flex min-h-[84px] items-center gap-3.5 rounded-v2-card border border-agria-green-bright/50 bg-agria-green-bright/10 p-4">
        <span aria-hidden="true" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-v2-tile bg-agria-green-bright text-agria-ink">
          <Icon name={card ? card.icon : 'check'} size={22} />
        </span>
        <div className="min-w-0">
          <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-white/65">{demo.forYou}</p>
          <p className="mt-0.5 text-base font-medium leading-snug text-agria-white">{card ? card.title : demo.nothing.title}</p>
          <p className="text-sm leading-snug text-agria-white/75">{card ? card.text : demo.nothing.text}</p>
        </div>
      </div>
    </div>
  );
}
