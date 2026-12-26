import { getPromo } from '@/lib/promo';

// PDF della promo del mese dal nostro dominio: lo prende da Agria Commercial e lo
// restituisce così com'è. La copia resta 5 minuti nella rete di Vercel, come i
// contenuti della pagina. Senza promo, senza PDF o con il gestionale che non
// risponde si torna a /promo: mai una pagina d'errore a chi apre il link.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FILENAME = 'inline; filename="Agria System - Promo del mese.pdf"';

export async function GET() {
  try {
    const { promo } = await getPromo();
    if (!promo?.pdf) throw new Error('nessun PDF per la promo attiva');
    const res = await fetch(promo.pdf, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15_000) });
    if (!res.ok || !res.headers.get('content-type')?.startsWith('application/pdf')) throw new Error(`risposta ${res.status}`);
    // in streaming: oltre 4,5 MB Vercel rifiuta le risposte intere
    return new Response(res.body, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': FILENAME,
        'Cache-Control': 'public, max-age=300, s-maxage=300',
      },
    });
  } catch (error) {
    console.error(`[promo] brochure non disponibile: ${error.message}`);
    return new Response(null, { status: 307, headers: { Location: '/promo', 'Cache-Control': 'no-store' } });
  }
}
