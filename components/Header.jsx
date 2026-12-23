'use client';
import { usePathname } from 'next/navigation';
import { SITE } from '../lib/site';

const LINKS = [
  ['/how-it-works/', 'How it works'],
  ['/after-hours-answering-service-for-plumbers/', 'After hours'],
  ['/speed-to-lead/', 'Speed to lead'],
  ['/follow-up-calls/', 'Follow-up calls'],
  ['/pricing/', 'Pricing'],
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="top">
      <a className="brand" href="/">{SITE.name}</a>
      <nav className="nav" aria-label="Main">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
        ))}
        <a className="cta" href="/#demo">Try the demo</a>
      </nav>
    </header>
  );
}
