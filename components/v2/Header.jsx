import Navbar from './Navbar';
import Logo from './Logo';
import { nav, megamenu, a11y } from '@/content/v2/navigation';
import { labels } from '@/content/v2/site';
import { sectors, sectorPath } from '@/content/v2/sectors';
import { allServices, servicePath } from '@/content/v2/services';
import { guidePath, guides } from '@/content/v2/guides';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { menuExtras, subServicePath, subServicesOf } from '@/content/v2/subservices';

// Prepara sul server le voci dei megamenu: al browser arrivano solo etichette
// e percorsi, non i file dati interi.
// Servizi con sotto-voci: { title, line, icon, children }; gli altri { href, ... }
function serviceItem(service) {
  const group = megamenu.services.groups[service.slug];
  const href = servicePath(service.slug);
  if (!group) return { href, title: service.title, line: service.menuTitle || service.result, icon: service.icon };
  return {
    key: service.slug,
    base: href,
    title: group.title,
    line: group.line,
    icon: service.icon,
    children: [
      { href, ...group.first },
      ...subServicesOf(service.slug).map((item) => ({ href: subServicePath(item), title: item.title, line: item.line })),
      ...(menuExtras[service.slug] || []).map(({ href: to, title, line }) => ({ href: to, title, line })),
    ],
  };
}

export default function Header() {
  const data = {
    nav: nav.filter((item) => !item.hidden),
    copy: megamenu,
    a11y,
    labels: { form: labels.form, formShort: labels.formShort, whatsappShort: labels.whatsappShort, newTab: labels.newTab },
    sectors: sectors.map((s) => ({ href: sectorPath(s.slug), title: s.name, line: s.menuLine, icon: s.icon })),
    services: allServices.map(serviceItem),
    solutions: solutions.map((s) => ({ href: solutionPath(s.slug), title: s.title, line: s.line })),
    guides: guides.map((g) => ({ href: guidePath(g.slug), title: g.menu })),
  };
  return <Navbar data={data} logo={<Logo dark />} />;
}
