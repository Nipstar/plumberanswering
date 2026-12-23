import { SITE } from '../../lib/site';
import { pageMeta, webPage, breadcrumbs, JsonLd } from '../../lib/seo';

const TITLE = 'Privacy Policy | Answering Service for Plumbers';
const DESC = 'How Antek Automation handles information collected through answeringserviceforplumbers.com, the demo line and the website chat.';
export const metadata = pageMeta({ path: '/privacy/', title: TITLE, description: DESC, og: 'home' });


export default function Privacy() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/privacy/', name: TITLE, description: DESC, og: 'home' }), breadcrumbs([['Home', '/'], ['Privacy policy', '/privacy/']])]} />
    <section className="band">
      <div className="wrap stack legal measure">
        <h1>Privacy policy</h1>
        <p className="muted">Last updated December 2026</p>
        <p>This site is run by Andy Norman, trading as {SITE.company}, a UK business. Questions about this policy go to <a href={'mailto:' + SITE.email}>{SITE.email}</a>.</p>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Contact form:</strong> your name, company, email, phone number and message.</li>
          <li><strong>Demo calls and website chat:</strong> the call recording or chat transcript, a summary, and the phone number you call from. Demo calls tell you they are recorded.</li>
          <li><strong>Bookings:</strong> the details you give when you book a call through Cal.com.</li>
          <li><strong>Basic site data:</strong> security checks by Cloudflare Turnstile and standard server logs.</li>
          <li><strong>Analytics:</strong> Google Analytics and Microsoft Clarity record how visitors use the site, such as pages viewed, clicks and scrolling, using cookies. Clarity may record anonymised session replays; form fields are masked. You can block these with your browser's cookie or tracking settings.</li>
        </ul>
        <h2>Why we use it</h2>
        <p>To reply to you, run the demo, book and hold calls, and improve the service. We don't sell your information and we don't add you to marketing lists without asking.</p>
        <h2>Who handles it for us</h2>
        <p>Cloudflare (hosting and security), Retell AI (voice and chat agents), Cal.com (booking), Google (email and analytics), Microsoft (Clarity analytics) and our own automation server. Some of these are in the United States.</p>
        <h2>How long we keep it</h2>
        <p>Enquiries and demo records are kept for up to 24 months, then deleted, unless you become a customer.</p>
        <h2>Text messages</h2>
        <p>We don't send marketing texts from this site. If a texting feature is added, it will only be used with your consent, and you can reply STOP at any time.</p>
        <h2>Your choices</h2>
        <p>You can ask for a copy of your information, or ask us to correct or delete it, by emailing <a href={'mailto:' + SITE.email}>{SITE.email}</a>.</p>
      </div>
    </section>
    </>
  );
}
