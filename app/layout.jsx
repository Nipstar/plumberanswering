import '@fontsource/sofia-sans/400.css';
import '@fontsource/sofia-sans/700.css';
import '@fontsource/sofia-sans-condensed/800.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatWidget from '../components/ChatWidget';
import Analytics from '../components/Analytics';
import ClickTracker from '../components/ClickTracker';
import MobileCta from '../components/MobileCta';
import { SITE } from '../lib/site';
import { pageMeta, org, person, website, answeringService, speedToLeadService, followUpService, catalog, JsonLd } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE.url),
  ...pageMeta({ path: '/', title: 'Answering Service for Plumbers | Done-for-You, 24/7', description: 'Done-for-you answering service for plumbers. Calls answered 24/7 in your company name, emergencies sent to your on-call tech, jobs booked. $397 a month.' }),
  title: { default: 'Answering Service for Plumbers | Done-for-You, 24/7', template: '%s' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  icons: { icon: '/logo.png', apple: '/apple-touch-icon.png' },
  authors: [{ name: SITE.owner }],
  creator: SITE.company,
  category: 'Business services',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0a2a5e' };

const siteGraph = [
  { ...org, hasOfferCatalog: catalog },
  person,
  website,
  answeringService,
  speedToLeadService,
  followUpService,
];

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <JsonLd graph={siteGraph} />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <Analytics />
        <ClickTracker />
        <MobileCta />
      </body>
    </html>
  );
}
