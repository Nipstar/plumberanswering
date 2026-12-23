// Page metadata and structured data helpers. Every fact comes from lib/site.js.
import { SITE, PRICE } from './site';

const U = (p = '/') => SITE.url + p;
export const ORG_ID = U('/#org');
export const PERSON_ID = U('/#andy');
export const SITE_ID = U('/#website');
export const SVC_ID = U('/#service');

// Metadata for one page: canonical, Open Graph and Twitter, all with the page's own image.
export function pageMeta({ path, title, description, og = 'home', absoluteTitle = true }) {
  const image = { url: `/og/${og}.png`, width: 1200, height: 630, alt: title };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, siteName: SITE.name, locale: 'en_US', title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export const person = {
  '@type': 'Person', '@id': PERSON_ID, name: SITE.owner, jobTitle: 'Founder',
  worksFor: { '@id': ORG_ID },
  description: 'Founder of Antek Automation and a Certified Retell Gold Partner, with more than 30 years in field service, from field engineer to service management.',
  knowsAbout: ['Field service management', 'Answering services', 'AI voice agents', 'Call handling for trades businesses', 'Emergency call triage', 'Workflow automation'],
  url: U('/#about'),
  ...(SITE.ownerPhoto ? { image: U(SITE.ownerPhoto) } : {}),
};

export const org = {
  '@type': 'Organization', '@id': ORG_ID, name: SITE.name, alternateName: 'Answering Service for Plumbers by Antek Automation',
  url: U('/'), email: SITE.email,
  logo: { '@type': 'ImageObject', url: U('/logo.png'), width: 512, height: 512 },
  image: U('/og/home.png'),
  description: `Done-for-you answering service for US plumbing companies: calls answered 24/7 in the company's name, emergencies sent to the on-call tech, routine jobs booked. ${PRICE.minutes.toLocaleString('en-US')} minutes for $${PRICE.monthly} a month.`,
  founder: { '@id': PERSON_ID },
  parentOrganization: { '@type': 'Organization', name: SITE.company, url: SITE.companyUrl },
  areaServed: { '@type': 'Country', name: 'United States' },
  knowsAbout: ['Answering service for plumbers', 'After hours answering service', 'AI receptionist', 'Emergency plumbing call triage', 'Speed to lead', 'Missed call text back', 'Estimate follow-up calls'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, availableLanguage: ['English'], areaServed: 'US' },
  sameAs: [SITE.companyUrl],
};

export const website = { '@type': 'WebSite', '@id': SITE_ID, url: U('/'), name: SITE.name, inLanguage: 'en-US', publisher: { '@id': ORG_ID } };

const monthly = (price, name, extra = {}) => ({
  '@type': 'Offer', name, price: String(price), priceCurrency: 'USD', availability: 'https://schema.org/InStock',
  priceSpecification: { '@type': 'UnitPriceSpecification', price: String(price), priceCurrency: 'USD', unitText: 'MONTH', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
  seller: { '@id': ORG_ID }, ...extra,
});

export const answeringService = {
  '@type': 'Service', '@id': SVC_ID, name: 'Answering service for plumbers', serviceType: 'Telephone answering service',
  description: 'Calls answered 24/7 in your company name. Emergencies are sorted from routine calls and sent to your on-call tech, routine jobs are booked onto your calendar, and you get a summary after every call. Built, trained and run for you.',
  provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Plumbing companies' },
  url: U('/'),
  offers: [
    monthly(PRICE.monthly, '12-month plan', { description: `${PRICE.minutes.toLocaleString('en-US')} minutes a month, then $${PRICE.overagePerMin} a minute. $${PRICE.setup12} setup, waived for the first ${PRICE.foundingSpots} companies.` }),
    monthly(PRICE.monthly, 'Month to month', { description: `${PRICE.minutes.toLocaleString('en-US')} minutes a month, then $${PRICE.overagePerMin} a minute. $${PRICE.setupMonthly.toLocaleString('en-US')} setup, 30 days' notice.` }),
  ],
};

const addOnService = (id, name, description, path) => ({
  '@type': 'Service', '@id': U(path + '#service'), name, description, provider: { '@id': ORG_ID }, url: U(path),
  areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', audienceType: 'Plumbing companies' },
  offers: [
    monthly(PRICE.addOnMonthly, 'Add-on to the answering service', { description: `No extra setup. Uses the answering service's ${PRICE.minutes.toLocaleString('en-US')} minutes.` }),
    monthly(PRICE.standaloneMonthly, 'On its own', { description: `$${PRICE.standaloneSetup} setup, ${PRICE.standaloneMinutes} minutes a month, then $${PRICE.overagePerMin} a minute.` }),
  ],
});

export const speedToLeadService = addOnService('stl', 'Speed to lead for plumbers', 'New web form, Angi and Thumbtack leads called back in about a minute in your company name, qualified and booked onto your calendar.', '/speed-to-lead/');
export const followUpService = addOnService('fu', 'Estimate follow-up calls for plumbers', 'Phone calls to people you have quoted or worked for, in your company name, to chase estimates and rebook yearly jobs. You only hear about the ones who say yes.', '/follow-up-calls/');

export const catalog = {
  '@type': 'OfferCatalog', name: 'Services for plumbing companies',
  itemListElement: [{ '@id': SVC_ID }, { '@id': speedToLeadService['@id'] }, { '@id': followUpService['@id'] }],
};

export function breadcrumbs(trail) {
  // trail: [['Home','/'], ['Pricing','/pricing/']]
  return { '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U(p) })) };
}

export function webPage({ path, name, description, type = 'WebPage', about, og = 'home' }) {
  return {
    '@type': type, '@id': U(path + '#webpage'), url: U(path), name, description, inLanguage: 'en-US',
    isPartOf: { '@id': SITE_ID }, publisher: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: U(`/og/${og}.png`), width: 1200, height: 630 },
    ...(about ? { about: { '@id': about } } : {}), dateModified: '2026-12-23',
  };
}

export function faqPage(items) {
  return { '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

export function JsonLd({ graph }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}
