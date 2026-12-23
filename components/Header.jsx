'use client';
import { useEffect, useState } from 'react';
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
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <header className={'top' + (open ? ' open' : '')}>
      <a className="brand" href="/">{SITE.name}</a>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
        <span className="bars" aria-hidden="true"><i /><i /><i /></span>
        <span>{open ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="main-nav" className="nav" aria-label="Main">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="cta" href="/#demo" onClick={() => setOpen(false)}>Try the demo</a>
        <a className="cta book" href={SITE.bookUrl} onClick={() => setOpen(false)}>Book a call</a>
      </nav>
    </header>
  );
}
