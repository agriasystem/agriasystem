import { llmsFullText } from '@/lib/llms-full';

// /llms-full.txt: le risposte di tutte le pagine in un solo documento
// (lib/llms-full.js). Statico, generato alla build.
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullText, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
