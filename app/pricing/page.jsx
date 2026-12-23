import { PageHero, PriceCards, BookBand, Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, SVC_ID } from '../../lib/seo';
import { PRICE, usd } from '../../lib/site';

const TITLE = 'Pricing: Flat Monthly Answering Service for Plumbers';
const DESC = `One flat price: ${usd(PRICE.monthly)} a month with ${PRICE.minutes.toLocaleString('en-US')} minutes, built and run for you. No per-call billing. Add-ons from ${usd(PRICE.addOnMonthly)}/mo.`;
export const metadata = pageMeta({ path: '/pricing/', title: TITLE, description: DESC, og: 'pricing' });

const MIN = PRICE.minutes.toLocaleString('en-US');
const FAQ = [
  ['How much does an answering service for plumbers cost?', `Ours is ${usd(PRICE.monthly)} a month with ${MIN} minutes included, then ${usd(PRICE.overagePerMin)} a minute. Most traditional services bill by the minute or by the call, so the bill climbs in your busiest weeks.`],
  ['What uses up minutes?', 'Time on the phone with callers, plus any speed-to-lead or follow-up calls if you add them. Spam calls are short and rarely add much. We warn you before you reach your allowance.'],
  ['Is there a contract?', `Pick 12 months with a ${usd(PRICE.setup12)} setup fee, waived for the first ${PRICE.foundingSpots} companies, or month to month with a ${usd(PRICE.setupMonthly)} setup fee and 30 days' notice.`],
  ['What does the setup fee cover?', 'We learn how your company works, build and train your receptionist on your services, area, prices and on-call rotation, then test it with you before it answers a real customer.'],
  ['What if it is not live in time?', `If your receptionist isn't live within ${PRICE.goLiveDays} days of us getting your details, you get your setup fee back. Missed call text back depends on carrier registration and sits outside that promise.`],
  ['What do speed to lead and follow-up calls cost?', `${usd(PRICE.addOnMonthly)} a month each added to the answering service, with no extra setup. On their own, ${usd(PRICE.standaloneMonthly)} a month, ${usd(PRICE.standaloneSetup)} setup and ${PRICE.standaloneMinutes} minutes.`],
];


export default function Pricing() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/pricing/', name: TITLE, description: DESC, og: 'pricing', about: SVC_ID }), breadcrumbs([['Home', '/'], ['Pricing', '/pricing/']]), faqPage(FAQ)]} />
      <PageHero eyebrow="Pricing" title="One flat price. You know the bill before the month starts."
        lead={`${usd(PRICE.monthly)} a month with ${PRICE.minutes.toLocaleString('en-US')} minutes included. We build it, train it on your company and run it. No per-call charges.`} />

      <section className="band">
        <div className="wrap stack" style={{ gap: 30 }}>
          <div className="split">
            <div className="stack">
              <h2>Answering service</h2>
              <p className="price" style={{ color: 'var(--navy)' }}>{usd(PRICE.monthly)}<span style={{ fontSize: 28 }}> a month</span></p>
              <p className="measure">{PRICE.minutes.toLocaleString('en-US')} minutes a month, then {usd(PRICE.overagePerMin)} a minute. We warn you before you get there.</p>
            </div>
            <ul className="list">
              <li>Answered 24/7 in your company's name</li>
              <li>Emergency triage and your on-call tech alerted</li>
              <li>Routine jobs booked onto your calendar</li>
              <li>A summary after every call</li>
              <li>Missed call text back, once your number is registered for business texting</li>
              <li>Setup, testing and every change done for you</li>
            </ul>
          </div>
          <h2 style={{ marginTop: 20 }}>Two ways to start</h2>
          <PriceCards />
          <p className="measure" style={{ fontSize: 20 }}><strong>Live in {PRICE.goLiveDays} days or your setup fee back.</strong> The clock starts when we have your details, and it counts once your receptionist passes the test calls we agree with you.</p>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap stack" style={{ gap: 28 }}>
          <h2>Add-ons, or on their own</h2>
          <div className="cards">
            {[['Speed to lead', 'We call new web form, Angi and Thumbtack leads back in about a minute, in your name.', '/speed-to-lead/'],
              ['Follow-up calls', 'We phone past quotes and customers to chase estimates and rebook yearly jobs.', '/follow-up-calls/']].map(([h, x, href]) => (
              <div className="card" key={h}>
                <h3>{h}</h3><p>{x}</p>
                <p><strong>{usd(PRICE.addOnMonthly)} a month</strong> added to the answering service, no extra setup. Uses your {PRICE.minutes.toLocaleString('en-US')} minutes.</p>
                <p><strong>{usd(PRICE.standaloneMonthly)} a month</strong> on its own, {usd(PRICE.standaloneSetup)} setup, {PRICE.standaloneMinutes} minutes, then {usd(PRICE.overagePerMin)} a minute.</p>
                <a href={href}>How it works</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Pricing questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <Reviews limit={3} tint />
      <BookBand title="Want to know if the numbers work for your company? Ask Andy." />
    </>
  );
}
