'use client';

import { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import Icon from '../Icon';
import { lockScroll, trapTab } from '@/lib/scrollLock';
import { form as copy } from '@/content/v2/contact';

// Finestra al centro dello schermo con il modulo: si apre da ogni bottone
// "Consulenza gratuita". Esc e clic fuori la chiudono; il focus resta nella
// finestra e alla chiusura torna al bottone di partenza. L'altezza segue lo
// spazio davvero visibile: su iPhone, con la tastiera aperta, il modulo si
// accorcia e il campo che si sta scrivendo resta in vista.
export default function FormDialog({ open, request, onClose }) {
  const rootRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const unlock = lockScroll();
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      trapTab(event, panelRef.current);
    };
    document.addEventListener('keydown', onKey);
    const view = window.visualViewport;
    const fit = () => {
      const root = rootRef.current;
      if (!root || !view || view.scale > 1.01) return;
      root.style.top = `${view.offsetTop}px`;
      root.style.height = `${view.height}px`;
    };
    fit();
    view?.addEventListener('resize', fit);
    view?.addEventListener('scroll', fit);
    return () => {
      unlock();
      document.removeEventListener('keydown', onKey);
      view?.removeEventListener('resize', fit);
      view?.removeEventListener('scroll', fit);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[70] ${open ? '' : 'pointer-events-none'}`} aria-hidden={open ? undefined : 'true'}>
      <div onClick={onClose} className={`absolute inset-0 bg-agria-ink/60 transition-opacity duration-200 md:backdrop-blur-[3px] ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div
        ref={rootRef}
        className="pointer-events-none fixed inset-x-0 top-0 flex h-[100dvh] items-center justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-6"
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
          data-open={open ? '' : undefined}
          className={`v2-dialog relative flex max-h-full w-full max-w-[680px] flex-col overflow-hidden rounded-v2-panel bg-agria-white shadow-v2-pop sm:max-h-[min(860px,100%)] sm:min-h-[min(580px,100%)] ${open ? 'pointer-events-auto' : ''}`}
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-agria-border py-2 pl-5 pr-2.5 sm:pl-8 sm:pr-4">
            <p className="text-[0.9375rem] font-medium text-agria-graphite">{copy.title}</p>
            <button type="button" onClick={onClose} aria-label={copy.close} className="v2-focus inline-flex h-11 w-11 items-center justify-center rounded-full text-agria-graphite hover:bg-agria-offwhite">
              <Icon name="close" size={22} />
            </button>
          </div>
          <div className="v2-scroll min-h-0 overflow-y-auto overscroll-contain px-5 pb-7 pt-5 sm:px-8 sm:pb-9 sm:pt-6">
            {/* request.id cambia a ogni apertura: modulo nuovo, niente dati tenuti da parte */}
            {request && <ContactForm key={request.id} variant="dialog" cta={request.cta} sector={request.sector} goal={request.goal} autoFocus />}
          </div>
        </div>
      </div>
    </div>
  );
}
