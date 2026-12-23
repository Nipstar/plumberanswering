export const dynamic = 'force-static';

const BASE = 'https://answeringserviceforplumbers.com';
const PAGES = [
  ['/', 1.0], ['/after-hours-answering-service-for-plumbers/', 0.9], ['/ai-receptionist-for-plumbers/', 0.8],
  ['/pricing/', 0.8], ['/how-it-works/', 0.7], ['/speed-to-lead/', 0.8], ['/follow-up-calls/', 0.7],
  ['/book/', 0.6], ['/contact/', 0.5], ['/privacy/', 0.2], ['/terms/', 0.2],
];

export default function sitemap() {
  const lastModified = new Date('2026-12-23');
  return PAGES.map(([p, priority]) => ({ url: BASE + p, lastModified, priority }));
}
