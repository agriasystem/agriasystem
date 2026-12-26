import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ogPages } from '@/lib/og';

// Immagine social di ogni pagina, creata alla build: /og/<percorso>.png.
// Elenco e testi: lib/og.js. Caratteri e marchio: assets/og.
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => ogPages.map(({ slug }) => ({ slug }));

const asset = (name) => readFileSync(join(process.cwd(), 'assets', 'og', name));

// la stessa trama a filari delle pagine
const lines = Array.from({ length: 17 }, (_, i) => i * 36 - 90)
  .map((y) => `<path d="M-40 ${y + 60} C 120 ${y - 40}, 250 ${y + 120}, 400 ${y + 30} S 600 ${y - 50}, 660 ${y + 10}"/>`)
  .join('');
const pattern = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="840" viewBox="0 0 600 420"><g fill="none" stroke="#ffffff" stroke-width="0.8">${lines}</g></svg>`
).toString('base64')}`;

export async function GET(request, props) {
  const params = await props.params;
  const page = ogPages.find(({ slug }) => slug.join('/') === params.slug.join('/'));
  if (!page) return new Response(null, { status: 404 });
  const size = page.title.length > 74 ? 58 : page.title.length > 52 ? 66 : 76;
  const mark = `data:image/png;base64,${asset('marchio.png').toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', color: '#fff', fontFamily: 'Inter', backgroundColor: '#08110d', backgroundImage: 'linear-gradient(125deg, #08110d 35%, #143a2d 75%, #3f8464 100%)' }}>
        <img src={pattern} width={1200} height={840} style={{ position: 'absolute', left: 0, top: -60, opacity: 0.13 }} alt="" />
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={mark} width={64} height={56} alt="" />
          <div style={{ display: 'flex', marginLeft: 20, fontSize: 38, letterSpacing: -0.8 }}>
            <span style={{ fontWeight: 500 }}>Agria</span>
            <span style={{ marginLeft: 10, color: 'rgba(255,255,255,0.72)' }}>System</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 28, color: '#7ae098' }}>{page.label}</div>
          <div style={{ display: 'flex', marginTop: 18, maxWidth: 1010, fontSize: size, fontWeight: 500, lineHeight: 1.1, letterSpacing: -1.6, textWrap: 'balance' }}>{page.title}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.8)' }}>agriasystem.com</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: asset('inter-latin-400-normal.woff'), weight: 400 },
        { name: 'Inter', data: asset('inter-latin-500-normal.woff'), weight: 500 },
      ],
    }
  );
}
