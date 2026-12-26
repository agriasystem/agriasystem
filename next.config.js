const { headerPolicy } = require('./lib/csp');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Unico dominio remoto delle foto: images.unsplash.com (manifest
  // content/agria/image-credits.json). Quelle foto passano dal loader di
  // AgriaImage, direttamente dal CDN di Unsplash; l'ottimizzatore del sito
  // riceve solo file locali (verificato su tutte le pagine della sitemap,
  // Prompt 28). Prima la regola accettava qualunque dominio.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' }],
    // qualità ammesse dall'ottimizzatore: solo quella usata (predefinita)
    qualities: [75],
  },
  // Redirect e 410 della migrazione: middleware.js con le regole di
  // lib/migration.js (serve il 410 e il vecchio dominio senza catene).
  // /soluzioni non ha una pagina indice (Prompt 23): rimanda a /servizi.
  // Questi redirect vengono prima del middleware: dal vecchio dominio
  // (OLD_HOSTS in lib/migration.js) si va subito al nuovo, senza catene.
  async redirects() {
    return [
      {
        source: '/soluzioni',
        has: [{ type: 'host', value: '(?:www\\.)?matteogaruzzo\\.com' }],
        destination: 'https://agriasystem.com/servizi',
        permanent: true,
      },
      { source: '/soluzioni', destination: '/servizi', permanent: true },
    ];
  },
  // /promo e la sua brochure (email di Agria Commercial): fuori dai motori di ricerca, e il codice
  // personale nell'indirizzo (?t=) non esce verso altri siti.
  // Prima regola: intestazioni di sicurezza su tutto il sito. Il browser carica
  // solo dai domini elencati (lib/csp.js), il sito non si incornicia altrove, i
  // file non cambiano tipo, agli altri siti arriva solo il dominio di provenienza
  // e per due anni si passa solo da HTTPS. HSTS vale per agriasystem.com senza
  // includeSubDomains: i sottodomini vanno prima controllati uno per uno.
  // Seconda: immagini e icone restano in cache un giorno e si aggiornano in
  // sottofondo; quelle di next/image e i file di /_next hanno già la loro.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: headerPolicy() },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
        ],
      },
      {
        source: '/:folder(images|icons|progetti)/:file*.:ext(webp|png|jpg|svg)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/promo/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
