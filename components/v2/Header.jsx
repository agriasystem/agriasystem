import Navbar from './Navbar';
import Logo from './Logo';
import { nav, megamenu, a11y } from '@/content/v2/navigation';
import { labels } from '@/content/v2/site';
import { sectors, sectorPath } from '@/content/v2/sectors';
import { allServices, servicePath } from '@/content/v2/services';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { projects, projectPath } from '@/content/v2/projects';

// Prepara sul server le voci dei megamenu: al browser arrivano solo etichette
// e percorsi, non i file dati interi.
export default function Header() {
  const featured = projects[0];
  const data = {
    nav: nav.filter((item) => !item.hidden),
    copy: megamenu,
    a11y,
    labels: { form: labels.form, formShort: labels.formShort, whatsappShort: labels.whatsappShort, newTab: labels.newTab },
    sectors: sectors.map((s) => ({ href: sectorPath(s.slug), title: s.name, line: s.menuLine, icon: s.icon })),
    services: allServices.map((s) => ({ href: servicePath(s.slug), title: s.menuTitle || s.title, line: s.result, icon: s.icon })),
    solutions: solutions.map((s) => ({ href: solutionPath(s.slug), title: s.title, line: s.line })),
    featured: { href: projectPath(featured.slug), name: featured.name, line: featured.menuLine, image: featured.card.image },
  };
  return <Navbar data={data} logo={<Logo dark />} />;
}
