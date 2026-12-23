import { PageHero, BookBand , Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, followUpService } from '../../lib/seo';
import { PRICE, usd } from '../../lib/site';

const TITLE = 'Estimate Follow-Up Calls for Plumbers';
const DESC = 'Follow-up calls for plumbers. We chase estimates and rebook yearly jobs in your company name, and you only hear about the customers who say yes.';
export const metadata = pageMeta({ path: '/follow-up-calls/', title: TITLE, description: DESC, og: 'follow-up-calls' });

const FAQ = [
  ['What are estimate follow-up calls?', 'Phone calls in your company name to people you have quoted, a few days after the quote, to answer questions and book the job while they are still deciding.'],
  ['Who gets called?', 'Your list, your rules. Send us the names, or we pick them up from your job software where we can. Anyone who says no is never called again.'],
  ['When do the calls happen?', 'Weekday daytimes, in the customer\'s time zone. Two tries, then it stops.'],
  ['What happens when someone says yes?', 'The job goes on your calendar and a summary of the call comes to you.'],
  ['How much do follow-up calls cost?', `${usd(PRICE.addOnMonthly)} a month added to the answering service, or ${usd(PRICE.standaloneMonthly)} a month on its own with a ${usd(PRICE.standaloneSetup)} setup fee and ${PRICE.standaloneMinutes} minutes.`],
];


const CALLS = [
  ['Repipe quote, $6,800', 'Quoted 9 days ago', 'Booked', '#d9f2e3', '#0f5c33'],
  ['Water heater swap, $2,400', 'Quoted 4 days ago', 'Call back Monday', '#fff1cc', '#6b4a00'],
  ['Drain cleaning, last March', 'Yearly service due', 'Booked', '#d9f2e3', '#0f5c33'],
  ['Sewer camera, $450', 'Quoted 2 weeks ago', 'Went elsewhere', '#eceff3', '#42536e'],
];
const KINDS = [
  ['Chase the estimate', 'Two or three days after you quote, while they\'re still deciding.', '"Just checking you got the quote for the repipe. Any questions I can pass on?"'],
  ['Rebook the yearly job', 'Water heater flushes, drain cleaning, backflow tests.', '"It\'s been a year since we flushed your water heater. Want to get that booked?"'],
  ['Check the job went well', 'A day after the work, so problems reach you first.', '"How\'s everything since Mike was out? Anything you\'re not happy with?"'],
  ['Wake up past customers', 'People you haven\'t heard from in a year or two.', '"We\'re booking spring maintenance in your area. Want a slot?"'],
];

export default function FollowUps() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/follow-up-calls/', name: TITLE, description: DESC, og: 'follow-up-calls', about: followUpService['@id'] }), breadcrumbs([['Home', '/'], ['Follow-up calls', '/follow-up-calls/']]), faqPage(FAQ)]} />
      <PageHero eyebrow="Follow-up calls for plumbers" title="The quotes you never chased are still sitting there"
        lead="We phone the people you've already quoted or worked for, in your company's name. Estimates get followed up, yearly jobs get rebooked, and you only hear about the ones who say yes.">
        <div className="panel" style={{ background: '#fff', color: 'var(--ink)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}><strong>This week's follow-ups</strong><span className="muted">Example</span></div>
          {CALLS.map(([who, why, out, bg, fg]) => (
            <div key={who} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', gap: 12, padding: '10px 0', borderBottom: '1px solid #d4e0f1', alignItems: 'center' }}>
              <span><strong style={{ display: 'block' }}>{who}</strong><span className="muted small">{why}</span></span>
              <span className="small" style={{ fontWeight: 700, padding: '6px 12px', borderRadius: 999, background: bg, color: fg }}>{out}</span>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>Nobody has time to call round old quotes</h2>
            <p className="measure">You drive out, look at the job and send a price. Then the phone rings with the next emergency and that quote never gets a second call.</p>
            <p className="measure">Plenty of those people were only waiting to be asked. Same with last year's customers who need their water heater flushed or their drains done again. They'll book someone. It might as well be you.</p>
          </div>
          <div className="panel" style={{ background: 'var(--pink)' }}>
            <h3 style={{ fontFamily: 'var(--body)', fontSize: 24 }}>Worth asking yourself</h3>
            {['How many estimates did you send last month that you never heard back on?', "What's one of those jobs worth?", 'When did you last call a past customer before they called you?'].map((q) => (
              <p key={q} style={{ padding: '14px 0', borderTop: '1px solid #f0b7ad' }}>{q}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap stack" style={{ gap: 30 }}>
          <h2>Four calls you'd make if you had the time</h2>
          <div className="cards">
            {KINDS.map(([h, x, say]) => (
              <div key={h} className="card"><h3>{h}</h3><p>{x}</p><p style={{ marginTop: 'auto', padding: '12px 14px', background: 'var(--sky2)', borderRadius: 8, fontStyle: 'italic' }}>{say}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>You decide who gets called, and when</h2>
          <ul className="list">
            <li><strong>Your list, your rules.</strong> Send us the names, or we pick them up from your job software where we can</li>
            <li><strong>Sensible hours.</strong> Weekday daytimes, in the customer's time zone</li>
            <li><strong>Two tries, then it stops.</strong> Nobody gets pestered in your name</li>
            <li><strong>Yes goes on your calendar</strong>, and a summary of every call comes to you</li>
            <li><strong>Permission first.</strong> We only call people who agreed to hear from you, and anyone who says no is never called again</li>
          </ul>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap cards">
          <div className="card"><p>Added to the answering service</p><p className="price">{usd(PRICE.addOnMonthly)}/mo</p><p>No extra setup. Uses your {PRICE.minutes.toLocaleString('en-US')} minutes.</p></div>
          <div className="card"><p>On its own</p><p className="price">{usd(PRICE.standaloneMonthly)}/mo</p><p>{usd(PRICE.standaloneSetup)} setup. {PRICE.standaloneMinutes} minutes, then {usd(PRICE.overagePerMin)} a minute.</p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Follow-up call questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <Reviews limit={3} />
      <BookBand title="Send us last month's quotes. We'll show you who's still interested." />
    </>
  );
}
