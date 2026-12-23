import { PageHero, BookBand, DemoSection , Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, SVC_ID } from '../../lib/seo';
import { PRICE } from '../../lib/site';

const TITLE = 'How Our Answering Service for Plumbers Works';
const DESC = `Live in ${PRICE.goLiveDays} days. We learn your plumbing company, build and train your receptionist, test it with you and run it after. You never touch the tech.`;
export const metadata = pageMeta({ path: '/how-it-works/', title: TITLE, description: DESC, og: 'how-it-works' });

const FAQ = [
  ['How long does it take to get set up?', `Live within ${PRICE.goLiveDays} days of us getting your details, or your setup fee back. Most of that time is testing with you.`],
  ['What do you need from me?', 'One call with Andy and a short form: your services, service area, hours, what counts as an emergency, who is on call, and how you want jobs booked.'],
  ['Do I have to learn any software?', 'No. You get call summaries and bookings by email or text. A dashboard is there if you want one, but you never need to touch the setup.'],
  ['How do changes work?', 'Email us. New tech, new hours, new prices or a new service area are usually changed the same or next business day.'],
  ['Does it work with my calendar or job software?', 'It books into your calendar, and we connect common field service tools where they allow it. We check yours on the setup call before you pay anything.'],
];


const STEPS = [
  ['We learn your company', 'A call with Andy and a short form: your services, service area, hours, what counts as an emergency, who is on call and how you want jobs booked.'],
  ['We build and train it', 'Your receptionist answers in your company name, asks your questions and knows your rules. You never write a prompt.'],
  ['We test it together', 'We run test calls on your real job types, emergencies included, and change anything you don\'t like before a customer hears it.'],
  ['You go live', 'You forward your number, all the time or only when you don\'t pick up. Summaries and bookings start on day one.'],
  ['We keep it running', 'New tech, new hours, new prices: email us and it\'s done. We check calls so problems get fixed before you notice.'],
];

const HOWTO = {
  '@type': 'HowTo', name: 'How to get a done-for-you answering service for your plumbing company',
  description: `From first call to go-live in ${PRICE.goLiveDays} days.`, totalTime: `P${PRICE.goLiveDays}D`,
  step: STEPS.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
};

export default function HowItWorks() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/how-it-works/', name: TITLE, description: DESC, og: 'how-it-works', about: SVC_ID }), breadcrumbs([['Home', '/'], ['How it works', '/how-it-works/']]), faqPage(FAQ), HOWTO]} />
      <PageHero eyebrow="How it works" title="You answer a few questions. We do the rest."
        lead={`Live within ${PRICE.goLiveDays} days of getting your details, or your setup fee back. No dashboards to learn unless you want one.`} />
      <section className="band">
        <div className="wrap">
          <ol className="cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {STEPS.map(([h, x], i) => (
              <li key={h} className="card panel">
                <span style={{ background: 'var(--red)', color: '#fff', fontWeight: 700, width: 44, height: 44, display: 'grid', placeItems: 'center' }}>{i + 1}</span>
                <h3>{h}</h3><p>{x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="band sky">
        <div className="wrap split">
          <h2>What you get after every call</h2>
          <div className="panel" style={{ background: '#fff' }}>
            <p className="small muted">Example summary</p>
            <p style={{ marginTop: 8 }}><strong>Emergency: burst pipe, water through kitchen ceiling.</strong> Main shutoff now off. 418 Alder Court, Austin 78704. Homeowner, no pets. On-call tech alerted 9:42 PM. Callback on caller ID.</p>
          </div>
        </div>
      </section>
      <DemoSection />
      <section className="band">
        <div className="wrap split">
          <h2>Setup questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <Reviews limit={3} />
      <BookBand />
    </>
  );
}
