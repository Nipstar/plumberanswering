// One place for every fact the site states. Change a price here and it changes everywhere.
export const SITE = {
  name: 'Answering Service for Plumbers',
  url: 'https://answeringserviceforplumbers.com',
  email: 'hello@antekautomation.com',
  owner: 'Andy Norman',
  ownerPhoto: '/andy.jpg', // shows on the home page and in the Person schema
  company: 'Antek Automation',
  companyUrl: 'https://www.antekautomation.com',
  // Set when the US Twilio number is live and bound to the demo agent. Until then the site
  // shows the browser demo only, never a placeholder number.
  demoPhone: { e164: '+17373399224', display: '(737) 339-9224' },
  demoCompany: 'Tallow Creek Plumbing',
  bookUrl: '/book/',
};

export const PRICE = {
  monthly: 397,
  minutes: 1000,
  overagePerMin: 0.35,
  setup12: 397,
  setupMonthly: 1200,
  foundingSpots: 5,
  goLiveDays: 14,
  addOnMonthly: 147,
  standaloneMonthly: 297,
  standaloneSetup: 497,
  standaloneMinutes: 500,
};

// Analytics. Each one switches on only when its ID is set.
export const ANALYTICS = {
  ga4: null,      // e.g. 'G-XXXXXXXXXX'
  clarity: null,  // e.g. 'abcd1234ef'
};

export const RETELL = {
  publicKey: 'public_key_b96440ad931cbd5326e4d',
  chatAgentId: 'agent_f5d6aed63ce2d02c2d28d1e55b',
};

export const LEAD_WEBHOOK = 'https://auto.juxtarank.com/webhook/antek-network-lead';
// "Antek WD4TP + US plumbers" widget in the Cloudflare account; the n8n workflow verifies it.
export const TURNSTILE_SITE_KEY = '0x4AAAAAAG2haXa16rRAl6fN';

export const usd = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });
