import { PageHero, BookBand, DemoSection } from '../../components/Blocks';
import { PRICE } from '../../lib/site';

export const metadata = {
  title: 'How Our Answering Service for Plumbers Works',
  description: `From first call to go-live in ${PRICE.goLiveDays} days. We learn your company, build and train your receptionist, test it with you and run it after. You don't touch the tech.`,
  alternates: { canonical: '/how-it-works/' },
};

const STEPS = [
  ['We learn your company', 'A call with Andy and a short form: your services, service area, hours, what counts as an emergency, who is on call and how you want jobs booked.'],
  ['We build and train it', 'Your receptionist answers in your company name, asks your questions and knows your rules. You never write a prompt.'],
  ['We test it together', 'We run test calls on your real job types, emergencies included, and change anything you don\'t like before a customer hears it.'],
  ['You go live', 'You forward your number, all the time or only when you don\'t pick up. Summaries and bookings start on day one.'],
  ['We keep it running', 'New tech, new hours, new prices: email us and it\'s done. We check calls so problems get fixed before you notice.'],
];

export default function HowItWorks() {
  return (
    <>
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
      <BookBand />
    </>
  );
}
