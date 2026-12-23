import { SITE, PRICE, usd } from '../../lib/site';
import { pageMeta, webPage, breadcrumbs, JsonLd } from '../../lib/seo';

const TITLE = 'Terms | Answering Service for Plumbers';
const DESC = 'Terms for using answeringserviceforplumbers.com and the plumbing answering service.';
export const metadata = pageMeta({ path: '/terms/', title: TITLE, description: DESC, og: 'home' });


export default function Terms() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/terms/', name: TITLE, description: DESC, og: 'home' }), breadcrumbs([['Home', '/'], ['Terms', '/terms/']])]} />
    <section className="band">
      <div className="wrap stack legal measure">
        <h1>Terms</h1>
        <p className="muted">Last updated December 2026</p>
        <p>This site and service are provided by Andy Norman, trading as {SITE.company}, a UK business. Contact: <a href={'mailto:' + SITE.email}>{SITE.email}</a>.</p>
        <h2>The website</h2>
        <p>Information on this site is general. Figures from the calculator and example calls are illustrations, not promises of results. The demo company, {SITE.demoCompany}, is made up.</p>
        <h2>The service</h2>
        <p>The full terms of service are in the agreement you sign before setup. In short: {usd(PRICE.monthly)} a month with {PRICE.minutes.toLocaleString('en-US')} minutes included, then {usd(PRICE.overagePerMin)} a minute. Either a 12-month term with a {usd(PRICE.setup12)} setup fee, or month to month with a {usd(PRICE.setupMonthly)} setup fee and 30 days' notice.</p>
        <p>If your receptionist isn't live within {PRICE.goLiveDays} days of us receiving your details, your setup fee is refunded. Missed call text back depends on carrier registration and is not part of that guarantee.</p>
        <h2>Emergencies</h2>
        <p>The receptionist is not an emergency service. It tells callers to contact 911 or their utility for gas leaks, fire and danger to life, and passes urgent plumbing calls to your on-call tech using the rules you set.</p>
        <h2>Calls you make to others</h2>
        <p>For speed to lead and follow-up calls, you confirm the people we call have agreed to hear from you. We stop calling anyone who asks.</p>
      </div>
    </section>
    </>
  );
}
