import '../globals.css';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/seo';

// Layout radice di /promo, la pagina a cui portano le email di Agria Commercial.
// Separato da quello del sito: niente menu, assistente, avviso cookie, Google
// Analytics né Speed Insights. L'unica misura è la visita (VisitBeacon).
const agriaSans = Inter({
  subsets: ['latin'],
  variable: '--font-agria-sans',
  display: 'swap',
});
const agriaMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-agria-mono',
  display: 'swap',
});

export const metadata = { metadataBase: new URL(SITE_URL) };

export default function PromoRootLayout({ children }) {
  return (
    <html lang="it" className={`${agriaSans.variable} ${agriaMono.variable}`}>
      <head>
        <link rel="icon" type="image/png" sizes="48x48" href="/icons/agria-icon-48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/icons/agria-icon-96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/agria-icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </head>
      <body className="bg-agria-white font-agria-sans text-agria-graphite">{children}</body>
    </html>
  );
}
