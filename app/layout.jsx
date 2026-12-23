import '@fontsource/sofia-sans/400.css';
import '@fontsource/sofia-sans/700.css';
import '@fontsource/sofia-sans-condensed/800.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import { SITE } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Answering Service for Plumbers | Done-for-You, 24/7', template: '%s' },
  description: 'Done-for-you answering service for plumbers. Calls answered 24/7 in your company name, emergencies sent to your on-call tech, jobs booked. $397 a month.',
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  alternates: { canonical: '/' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a2a5e' };

const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': SITE.url + '/#org', name: SITE.name, url: SITE.url, email: SITE.email,
      parentOrganization: { '@type': 'Organization', name: SITE.company, url: SITE.companyUrl },
      founder: { '@type': 'Person', name: SITE.owner } },
    { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url, name: SITE.name, inLanguage: 'en-US', publisher: { '@id': SITE.url + '/#org' } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
