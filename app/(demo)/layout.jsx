import '../globals.css';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SITE_URL } from '@/lib/seo';

// Layout radice di /demo: pagine di prova aperte dal telefono, dal codice QR e
// dai post. Niente menu del sito, assistente o avviso cookie: solo la
// statistica anonima delle visite di Vercel, la stessa del sito.
const agriaSans = Inter({ subsets: ['latin'], variable: '--font-agria-sans', display: 'swap' });
const agriaMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-agria-mono', display: 'swap' });

export const metadata = { metadataBase: new URL(SITE_URL) };
export const viewport = { themeColor: '#ffffff' };

export default function DemoRootLayout({ children }) {
  return (
    <html lang="it" className={`${agriaSans.variable} ${agriaMono.variable}`}>
      <head>
        <link rel="icon" type="image/png" sizes="48x48" href="/icons/agria-icon-48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icons/agria-icon-96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/agria-icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </head>
      <body className="v2 bg-agria-white font-agria-sans text-agria-graphite">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
