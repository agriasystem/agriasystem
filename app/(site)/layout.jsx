import '../globals.css';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/v2/Header';
import Footer from '@/components/v2/Footer';
import MobileBar from '@/components/v2/MobileBar';
import SiteScripts from '@/components/v2/SiteScripts';
import JsonLd from '@/components/agria/seo/JsonLd';
import { meta as homeMeta } from '@/content/v2/home';
import { labels } from '@/content/v2/site';
import { SITE_URL } from '@/lib/seo';
import { siteGraph } from '@/lib/schema';
import { defaultLocale } from '@/lib/i18n';

// Inter e IBM Plex Mono da next/font: nessuna richiesta a Google dal browser.
const agriaSans = Inter({
  subsets: ['latin'],
  variable: '--font-agria-sans',
  // optional: se Inter non arriva subito, la pagina resta sul carattere di
  // ripiego fino alla visita successiva. Con swap i titoli cambiavano gli a capo
  // all'arrivo del carattere (CLS fino a 0,09 su mobile).
  display: 'optional',
});
const agriaMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-agria-mono',
  display: 'swap',
  // Ripiego a passo fisso con la stessa larghezza di Plex Mono (0,6 em): le
  // etichette non cambiano gli a capo quando arriva il carattere, quindi niente
  // CLS. Il ripiego automatico di next/font (Arial adattato) li cambiava.
  adjustFontFallback: false,
  fallback: ['Courier New', 'monospace'],
});

// Valori di ripiego per le pagine senza metadata propri (404): ogni pagina li
// sostituisce con pageMetadata (lib/seo.js). Robots non è impostato qui: la 404
// riceve il noindex di Next, le pagine il proprio.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${homeMeta.title} | Agria System`,
  description: homeMeta.description,
};

// Organizzazione e sito (lib/schema.js) su ogni pagina; le pagine aggiungono
// i propri nodi collegati tramite @id.
export default function RootLayout({ children }) {
  return (
    <html lang={defaultLocale} className={`${agriaSans.variable} ${agriaMono.variable}`}>
      <head>
        {/* Favicon con percorsi nuovi: Google teneva in cache l'icona del vecchio
            marchio allo stesso indirizzo. /favicon.ico (Agria) resta servita per i
            client che la chiedono da soli, ma non è dichiarata. */}
        <link rel="icon" type="image/png" sizes="48x48" href="/icons/agria-icon-48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icons/agria-icon-96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/agria-icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      {/* --contact-bar: altezza della barra in basso sotto md (MobileBar), zero da
          md. Riserva lo spazio in fondo alla pagina dal primo disegno. */}
      <body className="v2 bg-agria-white pb-[var(--contact-bar)] [--contact-bar:calc(3.75rem+env(safe-area-inset-bottom))] md:[--contact-bar:0px]">
        <a href="#contenuto" className="v2-btn v2-btn-dark sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80]">
          {labels.skip}
        </a>
        <JsonLd data={siteGraph()} />
        <Header />
        <main id="contenuto">{children}</main>
        <Footer />
        <MobileBar />
        <SiteScripts />
        {/* Statistiche aggregate di Vercel, senza cookie e senza profilazione
            (Prompt 38, punto 10). Non sono nel layout di /promo. */}
        <Analytics />
        {/* Speed Insights di Vercel: Core Web Vitals dei visitatori reali, senza cookie. */}
        <SpeedInsights />
      </body>
    </html>
  );
}
