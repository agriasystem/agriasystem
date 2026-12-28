import { FILE, thumbnail } from '@/lib/social';

export const dynamic = 'force-dynamic';

const missing = () => new Response(null, { status: 404, headers: { 'Cache-Control': 'public, max-age=60' } });

// La miniatura passa dal sito: il browser di chi visita non contatta altri server.
export async function GET(_request, { params }) {
  const { file } = await params;
  if (!FILE.test(file)) return missing();
  try {
    const res = await thumbnail(file);
    if (!res.ok) return missing();
    const body = await res.arrayBuffer();
    const head = new TextDecoder('latin1').decode(body.slice(0, 12));
    if (body.byteLength > 200000 || !head.startsWith('RIFF') || !head.endsWith('WEBP')) return missing();
    return new Response(body, {
      headers: { 'Content-Type': 'image/webp', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=86400, s-maxage=604800' },
    });
  } catch {
    return missing();
  }
}
