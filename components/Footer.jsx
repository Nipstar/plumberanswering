import { SITE } from '../lib/site';

export default function Footer() {
  return (
    <footer className="foot">
      <span>
        {SITE.name}. Built and run by <a href={SITE.companyUrl}>{SITE.company}</a>, a Certified Retell Gold Partner.
        {' '}<a href={'mailto:' + SITE.email}>{SITE.email}</a>
      </span>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 22px' }}>
        <a href="/ai-receptionist-for-plumbers/">AI receptionist</a>
        <a href="/pricing/">Pricing</a>
        <a href="/contact/">Contact</a>
        <a href="/privacy/">Privacy</a>
        <a href="/terms/">Terms</a>
      </span>
    </footer>
  );
}
