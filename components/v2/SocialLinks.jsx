import SocialIcon from './SocialIcon';
import { labels, social } from '@/content/v2/site';

// I tre profili, solo con il logo: nel footer e in fondo ai menu.
export default function SocialLinks({ label, cta, dark = false, className = '' }) {
  const look = dark
    ? 'v2-focus-dark bg-white/10 text-agria-white hover:bg-agria-green-bright hover:text-agria-ink'
    : 'v2-focus bg-agria-white text-agria-ink hover:bg-agria-ink hover:text-agria-white';
  return (
    <ul aria-label={label} className={`flex gap-2 ${className}`}>
      {social.map((item) => (
        <li key={item.key}>
          <a href={item.href} target="_blank" rel="noopener noreferrer" data-cta={cta} className={`inline-flex h-11 w-11 items-center justify-center rounded-v2-tile transition-colors duration-200 ${look}`}>
            <SocialIcon name={item.key} />
            <span className="sr-only">
              {item.label} {labels.newTab}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
