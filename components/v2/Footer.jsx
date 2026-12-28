import Link from 'next/link';
import Icon from './Icon';
import Logo from './Logo';
import { footer } from '@/content/v2/navigation';
import { whole } from './ui';
import { contact, labels, social, whatsappHref } from '@/content/v2/site';
import { allServices, servicePath } from '@/content/v2/services';
import { projects, projectPath, labels as projectLabels } from '@/content/v2/projects';
import { guidePath, guides } from '@/content/v2/guides';
import { site } from '@/lib/data';

// dal telefono ogni voce occupa 44 px, da sm in su resta una riga di testo
const LINK = 'v2-focus inline-flex min-h-[44px] min-w-[44px] items-center rounded-sm py-1.5 text-[0.9375rem] leading-snug sm:inline sm:min-h-0 sm:py-0 text-agria-graphite hover:text-agria-ink hover:underline underline-offset-4';

function Column({ title, className = '', children }) {
  return (
    <div className={className}>
      <p className="v2-label mb-1.5 sm:mb-4">{title}</p>
      <ul className="sm:space-y-2.5">{children}</ul>
    </div>
  );
}

// Footer a pannello su #E4E8E3 (Prompt 38, punto 4.2.9): voci grandi a
// sinistra, tre colonne, riga finale con marchio, profili social e partita IVA.
export default function Footer() {
  return (
    <footer className="bg-agria-white px-3 pb-3 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-v2 rounded-v2-panel bg-agria-border p-5 sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <ul className="space-y-1.5">
            {footer.big.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`v2-focus v2-hover flex items-center justify-between rounded-v2-tile px-4 py-3 text-[1.375rem] font-medium tracking-[-0.01em] text-agria-ink ${i === 0 ? 'bg-agria-white' : 'hover:bg-agria-white/60'}`}
                >
                  {item.label}
                  <span aria-hidden="true" className="v2-arrow text-agria-green-dark">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 sm:gap-9">
            <Column title={footer.services}>
              {allServices.map((service) => (
                <li key={service.slug}>
                  <Link href={servicePath(service.slug)} className={LINK}>
                    <span>{whole(service.title)}</span>
                  </Link>
                </li>
              ))}
            </Column>
            <Column title={footer.projects.label} className="order-3 sm:order-none">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={projectPath(project.slug)} className={LINK}>
                    {project.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/progetti" className={LINK}>
                  {footer.projects.all || projectLabels.all}
                </Link>
              </li>
              <li className="pt-5 sm:pt-6">
                <p className="v2-label mb-1.5 sm:mb-4">{footer.guides}</p>
                <ul className="sm:space-y-2.5">
                  {guides.map((guide) => (
                    <li key={guide.slug}>
                      <Link href={guidePath(guide.slug)} className={LINK}>
                        {guide.crumb}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </Column>
            <Column title={footer.contact.label} className="order-2 row-span-2 sm:order-none sm:row-span-1">
              <li>
                <a href={whatsappHref('')} target="_blank" rel="noopener noreferrer" data-kind="whatsapp" data-cta="footer" className={LINK}>
                  {footer.contact.whatsapp}
                  <span className="sr-only"> {labels.newTab}</span>
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} data-cta="footer" className={LINK}>
                  {contact.phone}
                </a>
              </li>
              <li>
                <Link href={footer.contact.blog.href} className={LINK}>
                  {footer.contact.blog.label}
                </Link>
              </li>
              {footer.contact.legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>
          </div>
        </div>
        <div data-concierge-off="" className="mt-10 flex flex-col gap-4 border-t border-agria-grey/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-[34rem] text-sm leading-relaxed text-agria-grey">{footer.about}</p>
          </div>
          <div className="sm:text-right">
            <ul aria-label={footer.social} className="mb-1.5 flex flex-wrap gap-x-6 sm:mb-3 sm:justify-end">
              {social.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" data-cta="footer-social" className={`${LINK} gap-1.5 sm:!inline-flex`}>
                    {item.label}
                    <Icon name="external" size={16} />
                    <span className="sr-only"> {labels.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-grey">
              {footer.right} · <span className="whitespace-nowrap">P.IVA {site.vat}</span> · © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
