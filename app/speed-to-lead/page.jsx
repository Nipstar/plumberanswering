import { PageHero, BookBand , Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, speedToLeadService } from '../../lib/seo';
import { PRICE, usd } from '../../lib/site';

const TITLE = 'Speed to Lead for Plumbers: Call New Leads in a Minute';
const DESC = 'Speed to lead for plumbers. We call new web, Angi and Thumbtack leads in about a minute, in your company name, and book the job before anyone else.';
export const metadata = pageMeta({ path: '/speed-to-lead/', title: TITLE, description: DESC, og: 'speed-to-lead' });

const FAQ = [
  ['What is speed to lead?', 'How quickly you contact a new lead after they ask for a quote. Lead sites often send the same request to several plumbers, and the homeowner usually books whoever calls first.'],
  ['How fast do you call new leads?', 'In about a minute, in your company name, at any hour your rules allow.'],
  ['Which lead sources does it work with?', 'Your website form or any form that emails you, Angi and Thumbtack lead emails, and Facebook and Google lead forms. We check yours on the setup call.'],
  ['Is calling leads this way allowed?', 'We only call people who asked you to contact them, and we check your forms have the right permission wording before we switch it on.'],
  ['How much does speed to lead cost?', `${usd(PRICE.addOnMonthly)} a month added to the answering service, or ${usd(PRICE.standaloneMonthly)} a month on its own with a ${usd(PRICE.standaloneSetup)} setup fee and ${PRICE.standaloneMinutes} minutes.`],
];


const RACE = [
  ['2:03 PM', 'Homeowner sends a water heater request', '8%', 'var(--sun)'],
  ['2:04 PM', 'We call in your name and book Thursday morning', '18%', '#2fbf71'],
  ['2:40 PM', 'Second plumber calls. Already booked.', '55%', '#e86b5e'],
  ['5:55 PM', 'Third plumber calls back after work', '100%', '#e86b5e'],
];

export default function SpeedToLead() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/speed-to-lead/', name: TITLE, description: DESC, og: 'speed-to-lead', about: speedToLeadService['@id'] }), breadcrumbs([['Home', '/'], ['Speed to lead', '/speed-to-lead/']]), faqPage(FAQ)]} />
      <PageHero eyebrow="Speed to lead for plumbers" title="You paid for the lead. Be the first plumber to call it."
        lead="When a web form or an Angi or Thumbtack lead comes in, we call them back in about a minute, in your company's name. We find out what they need and book the job while they're still looking.">
        <div className="stack" style={{ gap: 0 }}>
          <p className="soft" style={{ marginBottom: 14 }}>One lead, three plumbers</p>
          {RACE.map(([t, x, w, c]) => (
            <div key={t} style={{ display: 'grid', gridTemplateColumns: '92px minmax(0,1fr)', gap: 16, padding: '14px 0', borderTop: '1px solid #3d63a3' }}>
              <strong style={{ fontSize: 22 }}>{t}</strong>
              <div className="stack" style={{ gap: 8 }}><span>{x}</span><span style={{ display: 'block', height: 12, borderRadius: 6, background: c, width: w }} /></div>
            </div>
          ))}
          <p className="small soft" style={{ marginTop: 14 }}>Illustrative example.</p>
        </div>
      </PageHero>

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>Most leads get sent to more than one plumber</h2>
            <p className="measure">Lead sites often send the same request to several companies. The homeowner books whoever gets back to them first, and that's rarely the one lying under a sink.</p>
            <p className="measure">By the time you've finished the job and checked your email, they've had a call, a quote and a time from somebody else. You still paid for the lead.</p>
          </div>
          <div className="panel" style={{ background: 'var(--pink)' }}>
            <h3 style={{ fontFamily: 'var(--body)', fontSize: 24 }}>Quick check on your own leads</h3>
            {['How long does a new lead wait before anyone calls it?', "What happens to leads that come in while you're on a job?", 'How many leads did you pay for last month that never became work?', 'Who chases them on a Saturday?'].map((q) => (
              <p key={q} style={{ padding: '14px 0', borderTop: '1px solid #f0b7ad' }}>{q}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap stack" style={{ gap: 30 }}>
          <h2>What happens when a lead comes in</h2>
          <ol className="cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {[['Lead arrives', 'From your website, a lead site or an ad form.'], ['We call it', 'In about a minute, in your company\'s name.'], ['It qualifies', 'What\'s wrong, how urgent, where they are, and whether you cover it.'], ['It books', 'Onto your calendar. A summary lands with you straight away.']].map(([h, x]) => (
              <li key={h} className="card"><h3>{h}</h3><p>{x}</p></li>
            ))}
          </ol>
          <p className="measure">Works with your website form or any form that emails you, Angi and Thumbtack lead emails, and Facebook and Google lead forms. We check yours on the setup call before you pay anything.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>Pricing</h2>
            <p className="measure small muted">We only call people who asked you to contact them, and we check your forms have the right permission wording before we switch it on.</p>
          </div>
          <div className="cards">
            <div className="card panel"><p>Added to the answering service</p><p className="price">{usd(PRICE.addOnMonthly)}/mo</p><p>No extra setup. Uses your {PRICE.minutes.toLocaleString('en-US')} minutes.</p></div>
            <div className="card panel"><p>On its own</p><p className="price">{usd(PRICE.standaloneMonthly)}/mo</p><p>{usd(PRICE.standaloneSetup)} setup. {PRICE.standaloneMinutes} minutes, then {usd(PRICE.overagePerMin)} a minute.</p></div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Speed to lead questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <Reviews limit={3} tint />
      <BookBand title="Stop paying for leads someone else books." />
    </>
  );
}
