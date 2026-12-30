import Logo from '@/components/v2/Logo';
import MenuDemo from '@/components/v2/demo/MenuDemo';
import { page } from '@/content/v2/demoMenu';
import { pageMetadata } from '@/lib/seo';

// Menu dimostrativo per ristoranti. Ci si arriva dai post e dal codice QR:
// fuori da menu, sitemap e motori di ricerca.
export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: '/demo/menu',
  robots: { index: false, follow: true },
});

export default function Page() {
  return (
    <div className="mx-auto max-w-[76rem] px-5 pb-12 lg:px-10 lg:pb-20">
      <header className="flex h-16 items-center justify-between gap-4 print:hidden">
        <Logo />
        <span className="text-sm text-agria-grey">{page.badge}</span>
      </header>
      <main>
        <h1 className="mt-4 max-w-[19ch] text-[1.85rem] font-medium leading-[1.1] tracking-[-0.03em] lg:mt-10 lg:text-[3rem] print:hidden">{page.heading}</h1>
        <p className="mb-5 mt-3 max-w-[56ch] text-base leading-relaxed text-agria-grey lg:text-lg print:hidden">{page.intro}</p>
        <MenuDemo />
      </main>
    </div>
  );
}
