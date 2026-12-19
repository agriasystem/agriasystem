'use client';

import { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import Icon from '../Icon';
import { form as copy } from '@/content/v2/contact';

// Pannello laterale con il modulo (Prompt 38, punto 9.1): si apre da ogni
// bottone "Parliamo del vostro progetto". Esc e clic fuori lo chiudono; il
// focus resta nel pannello e alla chiusura torna al bottone di partenza.
export default function FormDrawer({ open, request, onClose }) {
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
    <div className={`fixed inset-0 z-[70] ${open ? '' : 'pointer-events-none'}`} aria-hidden={open ? undefined : 'true'}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-agria-ink/45 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        data-open={open ? '' : undefined}
        className="v2-drawer v2-scroll absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto overscroll-contain bg-agria-white shadow-v2-pop sm:inset-y-3 sm:right-3 sm:rounded-v2-panel"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-agria-border bg-agria-white px-5 py-3 sm:px-7">
          <p className="v2-label">{copy.title}</p>
          <button type="button" onClick={onClose} aria-label={copy.close} className="v2-focus -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-v2-tile text-agria-graphite hover:bg-agria-offwhite">
            <Icon name="close" size={22} />
          </button>
        </div>
        <div className="px-5 pb-10 pt-6 sm:px-7">
          {/* request.id cambia a ogni apertura: modulo nuovo, niente dati tenuti da parte */}
          {request && <ContactForm key={request.id} variant="drawer" cta={request.cta} sector={request.sector} goal={request.goal} autoFocus />}
        </div>
      </div>
    </div>
  );
}
