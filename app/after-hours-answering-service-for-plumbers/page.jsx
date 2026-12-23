import { PageHero, BookBand, DemoSection, Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, SVC_ID } from '../../lib/seo';
import Calculator from '../../components/Calculator';

const TITLE = 'After Hours Answering Service for Plumbers';
const DESC = 'After hours answering for plumbers. Nights, weekends and holidays covered, emergencies sent to your on-call tech, routine jobs booked for the morning.';
export const metadata = pageMeta({ path: '/after-hours-answering-service-for-plumbers/', title: TITLE, description: DESC, og: 'after-hours' });

const FAQ = [
  ['Can it answer only after hours?', 'Yes. You choose: after hours only, only when you don\'t pick up, or every call.'],
  ['Who decides what counts as an emergency?', 'You do. We set your rules at setup, such as burst pipes, active flooding, sewage backup and no water, and change them whenever you ask.'],
  ['What happens with a gas smell or carbon monoxide?', 'The caller hears a safety line first: leave the building and call 911 or the gas utility. Only then does it take details for your team.'],
  ['What if my on-call tech doesn\'t answer?', 'We agree a backup at setup, such as a second tech or you, and the caller is told someone will call them back.'],
  ['What is missed call text back?', 'If a caller still hangs up or a call drops, they get a text from your company straight away so the job isn\'t lost. It switches on once your number is registered for business texting, usually 1 to 3 weeks.'],
];


export default function AfterHours() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/after-hours-answering-service-for-plumbers/', name: TITLE, description: DESC, og: 'after-hours', about: SVC_ID }), breadcrumbs([['Home', '/'], ['After hours answering', '/after-hours-answering-service-for-plumbers/']]), faqPage(FAQ)]} />
      <PageHero eyebrow="After hours and missed calls" title="After hours answering service for plumbers"
        lead="Burst pipes don't wait for office hours. We answer nights, weekends and holidays, send real emergencies to your on-call tech, and book everything else for the morning." />

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>The calls that matter most come when nobody's at the desk</h2>
            <p className="measure">Flooding, sewage backing up, no water at all. Those calls come at 9 PM on a Sunday, and the homeowner calls whoever picks up first.</p>
            <p className="measure">Voicemail loses them. So does an answering service that takes a message and can't tell a burst pipe from a dripping faucet.</p>
          </div>
          <ul className="list">
            <li><strong>Emergency triage.</strong> Burst pipes, active flooding, sewage backup, no water, and no heat if you cover heating</li>
            <li><strong>Safety first.</strong> Gas smell, carbon monoxide, fire or water near electrics get a safety line before any questions</li>
            <li><strong>Your on-call tech alerted</strong> by call or text, following your rotation, so you're not woken for a running toilet</li>
            <li><strong>Routine jobs booked</strong> for the next open slot</li>
            <li><strong>Missed call text back</strong> for any call that still slips through</li>
          </ul>
        </div>
      </section>

      <section className="band redband">
        <div className="wrap stack" style={{ gap: 30 }}>
          <h2>What do missed calls cost you now?</h2>
          <Calculator />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Missed call answering for plumbers</h2>
          <div className="stack">
            <p className="measure">Two layers. First, the receptionist answers, so calls stop being missed. Second, if a caller still hangs up, the line's busy, or a call drops, they get a text from your company straight away, so the job isn't lost to the next name on Google.</p>
            <p className="measure small muted">Text back is switched on once your number is registered for business texting. That's a carrier requirement and usually takes 1 to 3 weeks. Calls are answered from day one.</p>
          </div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap split">
          <h2>After hours questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <DemoSection />
      <Reviews limit={3} />
      <BookBand />
    </>
  );
}
