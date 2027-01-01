'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';
import SocialLinks from './SocialLinks';
import { whatsappHref } from '@/content/v2/site';
import { lockScroll, trapTab } from '@/lib/scrollLock';
import { useAway } from '@/lib/useAway';

// Navbar a 24 px dal bordo, megamenu e menu mobile (Prompt 38, punti
// 4.2.10 e 5.2). I megamenu si aprono al passaggio del mouse dopo 120 ms, al
// clic e da tastiera (Invio, Spazio, freccia giù); Esc li chiude e riporta il
// focus alla voce. Le voci arrivano da components/v2/Header.jsx. Nel pannello dei
// servizi ogni voce si apre al clic e mostra sotto le sue pagine.
// Scendendo oltre 140 px la barra si ritira, risalendo torna (lib/useAway.js).
// Barra, megamenu e menu mobile sono scuri (agria-ink, come le sezioni scure):
// testi chiari con contrasto AA, anello di focus verde chiaro (Prompt 39, 3.1).

const HOVER_MS = 120;
// anello di focus dei bottoni sulla barra scura
const BTN_FOCUS = 'focus-visible:ring-agria-green-bright focus-visible:ring-offset-agria-ink';

function MenuLink({ item, onNavigate, compact = false }) {
  return (
    <Link href={item.href} onClick={onNavigate} className={`v2-focus-dark v2-hover group flex gap-3 rounded-v2-tile hover:bg-white/[0.07] ${compact ? 'items-center p-2.5 [@media(max-height:760px)]:py-1' : 'p-3'}`}>
      {item.icon && (
        <span aria-hidden="true" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile bg-white/10 text-agria-green-bright">
          <Icon name={item.icon} size={22} />
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-base font-medium leading-snug text-agria-white">{item.title}</span>
        <span className="mt-0.5 block text-sm leading-snug text-white/65">{item.line}</span>
      </span>
    </Link>
  );
}

function SectorsPanel({ data, onNavigate }) {
  const { copy } = data;
  const { featured } = copy.sectors;
  return (
    <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="v2-label !text-white/60 px-3 pb-2 pt-1">{copy.sectors.title}</p>
        <ul className="grid gap-1 sm:grid-cols-2">
          {data.sectors.map((item) => (
            <li key={item.href}>
              <MenuLink item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
        <Link href={copy.sectors.all.href} onClick={onNavigate} className="v2-link !text-agria-green-bright focus-visible:!ring-agria-green-bright mx-3 mt-3 text-sm">
          {copy.sectors.all.label} <span aria-hidden="true" className="v2-arrow">→</span>
        </Link>
      </div>
      {/* scheda bianca: la trama a filari è già nell'apertura della home, dietro il menu */}
      <Link href={featured.href} onClick={onNavigate} className="v2-focus-dark v2-hover hidden flex-col rounded-v2-card bg-agria-white p-5 text-agria-graphite lg:flex">
        <span className="v2-label block !text-agria-green-dark">{featured.label}</span>
        <span className="mt-2 block text-lg font-medium leading-snug">{featured.title}</span>
        <span aria-hidden="true" className="mt-5 block space-y-2 text-sm leading-snug">
          <span className="ml-auto block w-fit max-w-[88%] rounded-[12px] rounded-br-[3px] bg-agria-green-dark px-3 py-2 text-agria-white">{featured.question}</span>
          <span className="block w-fit max-w-[88%] rounded-[12px] rounded-bl-[3px] bg-agria-offwhite px-3 py-2">{featured.answer}</span>
        </span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.9375rem] font-medium text-agria-green-dark">
          {featured.link} <span aria-hidden="true" className="v2-arrow">→</span>
        </span>
      </Link>
    </div>
  );
}

// Voce che si apre: al clic compaiono sotto le sue pagine. Sempre nel documento.
function ServiceGroup({ item, open, onToggle, onNavigate }) {
  const id = useId();
  return (
    <li className={`rounded-v2-tile transition-colors ${open ? 'bg-white/[0.06]' : ''}`}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} className="v2-focus-dark flex w-full items-center gap-3 rounded-v2-tile p-2.5 text-left hover:bg-white/[0.07] [@media(max-height:760px)]:py-1">
        <span aria-hidden="true" className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile transition-colors ${open ? 'bg-agria-green-bright text-agria-ink' : 'bg-white/10 text-agria-green-bright'}`}>
          <Icon name={item.icon} size={22} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-medium leading-snug text-agria-white">{item.title}</span>
          <span className="block text-sm leading-snug text-white/65">{item.line}</span>
        </span>
        <Icon name="chevron" size={16} className={`mr-1.5 shrink-0 text-white/65 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div id={id} className="v2-fold" data-open={open ? '' : undefined}>
        <ul className="grid gap-x-1 sm:grid-cols-2 sm:pl-[52px]">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link href={child.href} onClick={onNavigate} className="v2-focus-dark block rounded-v2-tile px-3 py-2 hover:bg-white/10">
                <span className="block text-[0.9375rem] font-medium leading-snug text-agria-white">{child.title}</span>
                <span className="block text-[0.8125rem] leading-snug text-white/65">{child.line}</span>
              </Link>
            </li>
          ))}
          <li aria-hidden="true" className="h-2 sm:col-span-2" />
        </ul>
      </div>
    </li>
  );
}

function ServicesPanel({ data, onNavigate }) {
  const { copy } = data;
  const pathname = usePathname();
  // aperta la voce della pagina in cui siamo, altrimenti la prima
  const current = data.services.find((item) => item.children && pathname.startsWith(item.base))?.key || data.services[0].key;
  const [open, setOpen] = useState(current);
  useEffect(() => setOpen(current), [current]);
  return (
    <div className="grid gap-3 lg:grid-cols-[1.75fr_1fr]">
      <div>
        <div className="flex items-center justify-between px-3 pb-2 pt-1">
          <p className="v2-label !text-white/60">{copy.services.title}</p>
          <Link href={copy.services.all.href} onClick={onNavigate} className="v2-link !text-agria-green-bright focus-visible:!ring-agria-green-bright text-sm">
            {copy.services.all.label} <span aria-hidden="true" className="v2-arrow">→</span>
          </Link>
        </div>
        <ul className="grid gap-0.5">
          {data.services.map((item) =>
            item.children ? (
              <ServiceGroup key={item.key} item={item} open={open === item.key} onToggle={() => setOpen(open === item.key ? null : item.key)} onNavigate={onNavigate} />
            ) : (
              <li key={item.href}>
                <MenuLink item={item} onNavigate={onNavigate} compact />
              </li>
            )
          )}
        </ul>
      </div>
      <div className="rounded-v2-card bg-white/[0.07] p-3">
        {[
          [copy.services.solutionsTitle, data.solutions],
          [copy.services.guidesTitle, data.guides],
        ].map(([title, items], i) => (
          <div key={title} className={i ? 'mt-2 border-t border-white/10 pt-3' : ''}>
            <p className="v2-label !text-white/60 px-3 pb-2 pt-1">{title}</p>
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={onNavigate} className="v2-focus-dark v2-hover flex min-h-[44px] items-center justify-between gap-3 rounded-v2-tile px-3 py-2 text-[0.9375rem] font-medium leading-snug text-agria-white hover:bg-white/10">
                    {item.title}
                    <span aria-hidden="true" className="v2-arrow text-agria-green-bright">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// Profili social in fondo ai menu: la barra resta pulita
const Follow = ({ label, className }) => (
  <div className={`flex items-center justify-between px-3 ${className}`}>
    <p className="text-[0.9375rem] font-medium text-white/75">{label}</p>
    <SocialLinks label={label} cta="menu-social" dark />
  </div>
);

const PANELS = { sectors: SectorsPanel, services: ServicesPanel };

export default function Navbar({ data, logo }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(null); // megamenu aperto (desktop)
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState(null); // gruppo aperto nel menu mobile
  const timer = useRef(null);
  const rootRef = useRef(null);
  const triggers = useRef({});

  // con un menu aperto la barra resta: chi sta leggendo le voci non la perde
  useAway(rootRef, Boolean(menu || mobile), pathname);

  const clear = () => clearTimeout(timer.current);
  const openSoon = (key) => {
    clear();
    timer.current = setTimeout(() => setMenu(key), HOVER_MS);
  };
  const closeSoon = () => {
    clear();
    timer.current = setTimeout(() => setMenu(null), HOVER_MS + 60);
  };
  const closeAll = () => {
    clear();
    setMenu(null);
    setMobile(false);
  };

  useEffect(() => {
    clear();
    setMenu(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    if (!menu && !mobile) return undefined;
    const onKey = (event) => {
      // nel menu del telefono il focus gira tra barra e voci
      if (mobile) trapTab(event, rootRef.current);
      if (event.key !== 'Escape') return;
      const key = menu;
      closeAll();
      if (key) triggers.current[key]?.focus();
      else triggers.current.mobile?.focus();
    };
    const onDown = (event) => {
      if (!rootRef.current?.contains(event.target)) closeAll();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menu, mobile]);

  useEffect(() => {
    if (!mobile) return undefined;
    // girando il telefono, o allargando la finestra, il menu lascia il posto alla barra
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setMobile(false);
    wide.addEventListener('change', onWide);
    const unlock = lockScroll();
    return () => {
      wide.removeEventListener('change', onWide);
      unlock();
    };
  }, [mobile]);

  // aprendo un gruppo quello sopra si chiude: la voce toccata resta sotto gli occhi
  useEffect(() => {
    if (!mobile || !section) return;
    document.getElementById(`voce-${section}`)?.scrollIntoView({ block: 'nearest' });
  }, [mobile, section]);

  const active = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const itemClass = (on) =>
    `v2-focus-dark inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-v2-tile px-3 text-[0.9375rem] font-medium transition-colors hover:bg-white/10 ${on ? 'text-agria-white' : 'text-white/75'}`;

  return (
    <header ref={rootRef} className="v2-head fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] md:top-6" onBlur={(event) => {
      if (menu && !event.currentTarget.contains(event.relatedTarget)) setMenu(null);
    }}>
      {/* velo dietro il menu del telefono: toccandolo si chiude */}
      <div aria-hidden="true" onClick={closeAll} className={`fixed inset-0 -z-10 bg-agria-ink/55 transition-opacity duration-200 lg:hidden ${mobile ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <div className="relative mx-auto max-w-v2">
        <div className="flex h-14 items-center justify-between gap-4 rounded-v2-nav border border-white/10 bg-agria-ink text-agria-white pl-4 pr-2 shadow-v2-pop md:h-16 md:bg-agria-ink/95 md:pl-5 md:pr-3 md:backdrop-blur">
          {logo}
          <nav aria-label={data.a11y.main} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {data.nav.map((item) =>
                item.menu ? (
                  <li key={item.key} onPointerEnter={(e) => e.pointerType === 'mouse' && openSoon(item.menu)} onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}>
                    <button
                      type="button"
                      ref={(node) => {
                        triggers.current[item.menu] = node;
                      }}
                      aria-expanded={menu === item.menu}
                      aria-controls={`megamenu-${item.menu}`}
                      onClick={() => {
                        clear();
                        setMenu(menu === item.menu ? null : item.menu);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'ArrowDown') {
                          event.preventDefault();
                          setMenu(item.menu);
                          requestAnimationFrame(() => document.querySelector(`#megamenu-${item.menu} a, #megamenu-${item.menu} button`)?.focus());
                        }
                      }}
                      className={itemClass(active(item.href) || (item.menu === 'services' && pathname.startsWith('/soluzioni')))}
                    >
                      {item.label}
                      <Icon name="chevron" size={14} className={`transition-transform duration-200 ${menu === item.menu ? 'rotate-180' : ''}`} />
                    </button>
                  </li>
                ) : (
                  <li key={item.key}>
                    <Link href={item.href} aria-current={active(item.href) ? 'page' : undefined} className={itemClass(active(item.href))}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <a
              href={whatsappHref(pathname)}
              target="_blank"
              rel="noopener noreferrer"
              data-kind="whatsapp"
              data-cta="navbar"
              className={`v2-btn hidden border border-white/25 !px-4 text-agria-white hover:border-white/60 md:inline-flex ${BTN_FOCUS}`}
            >
              <Icon name="message" size={18} />
              {/* tra lg e xl resta l'icona: il nome è letto dagli screen reader */}
              <span className="lg:sr-only xl:not-sr-only">{data.labels.whatsappShort}</span>
              <span className="sr-only"> {data.labels.newTab}</span>
            </a>
            <a href="/contatti" data-form="" data-cta="navbar" className={`v2-btn v2-btn-primary hidden sm:inline-flex ${BTN_FOCUS}`}>
              <span className="xl:hidden">{data.labels.formShort}</span>
              <span className="hidden xl:inline">{data.labels.form}</span>
              <span aria-hidden="true" className="v2-arrow">→</span>
            </a>
            <button
              type="button"
              ref={(node) => {
                triggers.current.mobile = node;
              }}
              aria-expanded={mobile}
              aria-controls="menu-mobile"
              aria-label={mobile ? data.a11y.close : data.a11y.open}
              onClick={() => {
                if (!mobile) setSection(null);
                setMobile(!mobile);
              }}
              className="v2-focus-dark inline-flex h-11 w-11 items-center justify-center rounded-v2-tile text-agria-white hover:bg-white/10 lg:hidden"
            >
              <Icon name={mobile ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>

        {/* megamenu (da lg) */}
        {Object.entries(PANELS).map(([key, Panel]) => (
          <div
            key={key}
            id={`megamenu-${key}`}
            data-open={menu === key ? '' : undefined}
            onPointerEnter={(e) => e.pointerType === 'mouse' && clear()}
            onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}
            className="v2-pop absolute inset-x-0 top-full hidden pt-2 lg:block"
          >
            <div className="v2-scroll max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-v2-panel border border-white/10 bg-agria-ink p-3 text-agria-white shadow-v2-pop">
              <Panel data={data} onNavigate={closeAll} />
              <Follow label={data.a11y.follow} className="mt-3 border-t border-white/10 pt-3 [@media(max-height:760px)]:hidden" />
            </div>
          </div>
        ))}

        {/* menu mobile (sotto lg) */}
        <div id="menu-mobile" data-open={mobile ? '' : undefined} className="v2-pop absolute inset-x-0 top-full pt-2 lg:hidden">
          <nav aria-label={data.a11y.mobile} className="v2-scroll max-h-[calc(100dvh-6.25rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain rounded-v2-panel border border-white/10 bg-agria-ink p-3 text-agria-white shadow-v2-pop">
            <ul>
              {data.nav.map((item) => {
                const Panel = item.menu && PANELS[item.menu];
                const isOpen = section === item.key;
                return (
                  <li key={item.key} className="border-b border-white/10 last:border-0">
                    {Panel ? (
                      <>
                        <button
                          type="button"
                          id={`voce-${item.key}`}
                          aria-controls={`voci-${item.key}`}
                          aria-expanded={isOpen}
                          onClick={() => setSection(isOpen ? null : item.key)}
                          className="v2-focus-dark flex min-h-[52px] w-full items-center justify-between rounded-v2-tile px-3 text-left text-lg font-medium text-agria-white"
                        >
                          {item.label}
                          <Icon name="chevron" size={18} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <div id={`voci-${item.key}`}>
                          {isOpen && (
                            <div className="v2-unfold pb-3">
                              <Panel data={data} onNavigate={closeAll} />
                            </div>
                          )}
                        </div>
                      </>
                    ) : (
                      <Link href={item.href} onClick={closeAll} className="v2-focus-dark flex min-h-[52px] items-center rounded-v2-tile px-3 text-lg font-medium text-agria-white">
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <a href="/contatti" data-form="" data-cta="menu-mobile" onClick={() => setMobile(false)} className={`v2-btn v2-btn-primary mt-3 w-full sm:hidden ${BTN_FOCUS}`}>
              {data.labels.form}
              <span aria-hidden="true" className="v2-arrow">→</span>
            </a>
            <Follow label={data.a11y.follow} className="mt-3 pb-1" />
          </nav>
        </div>
      </div>
    </header>
  );
}
