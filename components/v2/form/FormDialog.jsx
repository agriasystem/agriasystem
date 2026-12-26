'use client';

import { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import Icon from '../Icon';
import { form as copy } from '@/content/v2/contact';

// Finestra al centro dello schermo con il modulo: si apre da ogni bottone
// "Consulenza gratuita". Esc e clic fuori la chiudono; il focus resta nella
// finestra e alla chiusura torna al bottone di partenza.
export default function FormDialog({ open, request, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = panelRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 ${open ? '' : 'pointer-events-none'}`} aria-hidden={open ? undefined : 'true'}>
      <div onClick={onClose} className={`absolute inset-0 bg-agria-ink/60 backdrop-blur-[3px] transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        data-open={open ? '' : undefined}
        className="v2-dialog relative flex max-h-[calc(100dvh-24px)] w-full max-w-[680px] flex-col overflow-hidden rounded-v2-panel bg-agria-white shadow-v2-pop sm:max-h-[min(860px,calc(100dvh-48px))] sm:min-h-[min(580px,calc(100dvh-48px))]"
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
  );
}
