'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { whatsappHref } from '@/content/v2/site';

// Navbar fissa a 24 px dal bordo, megamenu e menu mobile (Prompt 38, punti
// 4.2.10 e 5.2). I megamenu si aprono al passaggio del mouse dopo 120 ms, al
// clic e da tastiera (Invio, Spazio, freccia giù); Esc li chiude e riporta il
// focus alla voce. Le voci arrivano da components/v2/Header.jsx.
// Barra, megamenu e menu mobile sono scuri (agria-ink, come le sezioni scure):
// testi chiari con contrasto AA, anello di focus verde chiaro (Prompt 39, 3.1).

const HOVER_MS = 120;
// anello di focus dei bottoni sulla barra scura
const BTN_FOCUS = 'focus-visible:ring-agria-green-bright focus-visible:ring-offset-agria-ink';

function MenuLink({ item, onNavigate }) {
  return (
    <Link href={item.href} onClick={onNavigate} className="v2-focus-dark v2-hover group flex gap-3 rounded-v2-tile p-3 hover:bg-white/[0.07]">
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
  const { featured, copy } = data;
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
      <Link href={featured.href} onClick={onNavigate} className="v2-focus-dark v2-hover hidden rounded-v2-card bg-white/[0.07] p-3 lg:block">
        <span className="block overflow-hidden rounded-v2-tile border border-white/10 bg-agria-ink">
          <Image src={featured.image.src} alt="" width={featured.image.width} height={featured.image.height} sizes="520px" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
        </span>
        <span className="v2-label !text-white/60 mt-3 block px-1">{copy.sectors.featured.label}</span>
        <span className="mt-1 block px-1 text-base font-medium text-agria-white">{featured.name}</span>
        <span className="block px-1 text-sm leading-snug text-white/65">{featured.line}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 px-1 pb-1 text-sm font-medium text-agria-green-bright">
          {copy.sectors.featured.link} <span aria-hidden="true" className="v2-arrow">→</span>
        </span>
      </Link>
    </div>
  );
}

function ServicesPanel({ data, onNavigate }) {
  const { copy } = data;
  return (
    <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr]">
      <div>
        <p className="v2-label !text-white/60 px-3 pb-2 pt-1">{copy.services.title}</p>
        <ul className="grid gap-1 sm:grid-cols-2">
          {data.services.map((item) => (
            <li key={item.href}>
              <MenuLink item={item} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
        <Link href={copy.services.all.href} onClick={onNavigate} className="v2-link !text-agria-green-bright focus-visible:!ring-agria-green-bright mx-3 mt-3 text-sm">
          {copy.services.all.label} <span aria-hidden="true" className="v2-arrow">→</span>
        </Link>
      </div>
      <div className="rounded-v2-card bg-white/[0.07] p-3">
        <p className="v2-label !text-white/60 px-3 pb-2 pt-1">{copy.services.solutionsTitle}</p>
        <ul>
          {data.solutions.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={onNavigate} className="v2-focus-dark v2-hover flex items-center justify-between gap-3 rounded-v2-tile px-3 py-2.5 text-[0.9375rem] font-medium leading-snug text-agria-white hover:bg-white/10">
                {item.title}
                <span aria-hidden="true" className="v2-arrow text-agria-green-bright">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const PANELS = { sectors: SectorsPanel, services: ServicesPanel };

export default function Navbar({ data, logo }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(null); // megamenu aperto (desktop)
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState(null); // gruppo aperto nel menu mobile
  const timer = useRef(null);
  const rootRef = useRef(null);
  const triggers = useRef({});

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
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobile]);

  const active = (href) => pathname === href || pathname.startsWith(`${href}/`);
  const itemClass = (on) =>
    `v2-focus-dark inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-v2-tile px-3 text-[0.9375rem] font-medium transition-colors hover:bg-white/10 ${on ? 'text-agria-white' : 'text-white/75'}`;

  return (
    <header ref={rootRef} className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6 md:top-6" onBlur={(event) => {
      if (menu && !event.currentTarget.contains(event.relatedTarget)) setMenu(null);
    }}>
      <div className="relative mx-auto max-w-v2">
        <div className="flex h-14 items-center justify-between gap-4 rounded-v2-nav border border-white/10 bg-agria-ink/95 text-agria-white pl-4 pr-2 shadow-v2-pop backdrop-blur md:h-16 md:pl-5 md:pr-3">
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
                          requestAnimationFrame(() => document.querySelector(`#megamenu-${item.menu} a`)?.focus());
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
              onClick={() => setMobile((value) => !value)}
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
            <div className="rounded-v2-panel border border-white/10 bg-agria-ink p-3 text-agria-white shadow-v2-pop">
              <Panel data={data} onNavigate={closeAll} />
            </div>
          </div>
        ))}

        {/* menu mobile (sotto lg) */}
        <div id="menu-mobile" data-open={mobile ? '' : undefined} className="v2-pop absolute inset-x-0 top-full pt-2 lg:hidden">
          <nav aria-label={data.a11y.mobile} className="v2-scroll max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-v2-panel border border-white/10 bg-agria-ink p-3 text-agria-white shadow-v2-pop">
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
                          aria-expanded={isOpen}
                          onClick={() => setSection(isOpen ? null : item.key)}
                          className="v2-focus-dark flex min-h-[52px] w-full items-center justify-between rounded-v2-tile px-3 text-left text-lg font-medium text-agria-white"
                        >
                          {item.label}
                          <Icon name="chevron" size={18} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                          <div className="pb-3">
                            <Panel data={data} onNavigate={closeAll} />
                          </div>
                        )}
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
          </nav>
        </div>
      </div>
    </header>
  );
}
