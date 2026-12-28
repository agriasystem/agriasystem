import { NextResponse } from 'next/server';
import { latest } from '@/lib/social';

export const dynamic = 'force-dynamic';

// In linea contano gli orari veri; in anteprima e in locale si vede tutto il programma.
export async function GET() {
  const items = await latest(process.env.VERCEL_ENV === 'production' ? Date.now() : Infinity);
  return NextResponse.json({ items }, { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600' } });
}
