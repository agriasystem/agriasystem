import { knowledge, suggestions } from '@/lib/concierge/knowledge';

// Risposte del concierge: file statico, scaricato dal browser solo quando qualcuno
// apre il concierge. Contiene testi già pubblici nelle pagine. La ricerca avviene
// nel browser: le domande non lasciano il dispositivo di chi scrive.
export const dynamic = 'force-static';

export function GET() {
  const entries = knowledge();
  return Response.json(
    { entries, suggested: suggestions(entries) },
    { headers: { 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400', 'X-Robots-Tag': 'noindex' } }
  );
}
