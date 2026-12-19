import { llmsText } from '@/content/v2/llms';

// /llms.txt: presentazione del sito per gli assistenti AI (Prompt 38, punto
// 6.8). Testo in content/v2/llms.js. Statico, generato alla build.
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsText, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
