import Calculator from '../components/Calculator';
import { HeroArt, DemoSection, PriceCards, BookBand, Faq, Reviews } from '../components/Blocks';
import { PRICE, usd, SITE } from '../lib/site';
import { pageMeta, webPage, faqPage, JsonLd, SVC_ID } from '../lib/seo';

const TITLE = 'Answering Service for Plumbers | 24/7, Done for You | $397/mo';
const DESC = 'Answering service for plumbers: every call answered 24/7 in your company name, emergencies sent to your on-call tech, jobs booked. Done for you, $397/mo.';
export const metadata = pageMeta({ path: '/', title: TITLE, description: DESC, og: 'home' });

const MIN = PRICE.minutes.toLocaleString('en-US');
const FAQ = [
  ['What is an answering service for plumbers?', `It answers your phone when you can't, in your company's name, 24 hours a day. Ours asks what's wrong, how urgent it is and where the caller is, sends real emergencies to your on-call tech, books routine jobs onto your calendar and sends you a summary of every call.`],
  ['How much does an answering service for plumbers cost?', `Ours is ${usd(PRICE.monthly)} a month with ${MIN} minutes included, then ${usd(PRICE.overagePerMin)} a minute, and we warn you before you get there. Setup is ${usd(PRICE.setup12)} on a 12-month plan, waived for the first ${PRICE.foundingSpots} companies, or ${usd(PRICE.setupMonthly)} month to month. Traditional call centers usually bill every minute or every call.`],
  ['Will callers know it\'s AI?', 'If they ask, it tells them. It never pretends to be you. Most people with water on the floor just want to know someone is on the way.'],
  ['Is it a 24/7 answering service?', 'Yes. Nights, weekends and holidays. You can also have it answer only after hours, or only when you don\'t pick up.'],
  ['How does it handle plumbing emergencies?', 'You set the rules. Burst pipes, active flooding, sewage backup and no water are typical emergencies. Gas smells, carbon monoxide, fire or water near electrics get a safety line first. Emergencies go to your on-call tech by call or text, following your rotation.'],
  ['Can I keep my business number?', 'Yes. You forward your existing number to us, all the time or only when you don\'t answer. Customers dial what they\'ve always dialed.'],
  ['Does it quote prices?', 'Only the prices you give it, and only if you want it to. It never makes up a number.'],
  ['How long does setup take?', `Live within ${PRICE.goLiveDays} days of us getting your details, or your setup fee back. Missed call text back follows once your number is registered for business texting, usually 1 to 3 weeks.`],
  ['Who builds and looks after it?', 'Andy Norman, who has spent more than 30 years in field service and is a Certified Retell Gold Partner. He builds your receptionist, tests it with you and makes every change you ask for.'],
];


const LOG = [
  ['9:14 AM', 'Water heater is out', 'Missed. No voicemail.', '-$1,900', '#b81f12'],
  ['11:47 AM', 'Main line backed up', 'Missed. Called someone else.', '-$650', '#b81f12'],
  ['2:03 PM', "Toilet won't stop running", 'You called back at 6. Already fixed.', '-$225', '#b81f12'],
  ['9:41 PM', 'Burst pipe upstairs', 'Answered for you. On-call tech alerted.', '+$850', '#0f6b3c'],
];
const URGENT = [
  ['us', "Tallow Creek Plumbing, this call is recorded. What's going on?"],
  ['them', "Water's coming through my kitchen ceiling."],
  ['us', 'If you can get to it safely, turn off the main water shutoff, and stay clear of water near any outlets or lights. Is anyone in danger?'],
  ['them', "No, it's off now."],
  ['us', "What's the address?"],
  ['them', '418 Alder Court.'],
  ['us', "I'm marking this as an emergency for our on-call tech. He'll call you back on this number."],
];
const ROUTINE = [
  ['us', "Tallow Creek Plumbing, this call is recorded. What's going on?"],
  ['them', "Water heater's only getting lukewarm."],
  ['us', 'Any leaking around it, or just not hot enough?'],
  ['them', "Just not hot. It's at 22 Mercer Lane."],
  ['us', 'What day suits you best for the tech to come out?'],
  ['them', 'Thursday morning.'],
  ['us', "Got it. The office will call you to confirm a time Thursday morning."],
];

function Convo({ lines, color, bg }) {
  return lines.map(([who, x], i) => (
    <p key={i} className={'bub ' + who} style={who === 'them' ? { background: color } : undefined}>{x}</p>
  ));
}

export default function Home() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/', name: TITLE, description: DESC, about: SVC_ID }), faqPage(FAQ)]} />
      <section className="dark hero">
        <div className="copy">
          <h1>The answering service for plumbers who can't get to the phone</h1>
          <p className="lead soft measure">You're under a sink, on the road or asleep. We answer every call in your company's name, work out what's urgent, get your on-call tech for the real emergencies and book the rest.</p>
          <div className="btns">
            <a className="btn" href="#demo">Try the demo</a>
            <a className="btn white" href="/book/">Book a call with Andy</a>
          </div>
          <p className="soft">{usd(PRICE.monthly)} a month. {PRICE.minutes.toLocaleString('en-US')} minutes included. We build it, test it and run it for you.</p>
        </div>
        <div className="art"><HeroArt /></div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>They don't leave a voicemail. They call the next plumber.</h2>
            <p className="measure">Someone with water on the floor isn't going to wait for a callback. If you don't pick up, they keep dialing until somebody does.</p>
            <p className="measure">And you probably paid for that ring: the Google ad, the Angi lead, the wrap on the truck. You did the work of getting the call. Then you were busy doing the work.</p>
          </div>
          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, paddingBottom: 14, borderBottom: '2px solid var(--ink)' }}><strong>Tuesday on your phone</strong><span className="muted">Example day</span></div>
            {LOG.map(([t, who, what, amt, c]) => (
              <div className="log-row" key={t}><span className="muted small">{t}</span><span><strong style={{ display: 'block' }}>{who}</strong><span className="muted small">{what}</span></span><strong className="amt" style={{ color: c }}>{amt}</strong></div>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, paddingTop: 18 }}><span>Lost while you worked</span><strong style={{ font: '800 46px/1 var(--cond)', color: '#b81f12' }}>$2,775</strong></div>
          </div>
        </div>
      </section>

      <section id="cost" className="band redband">
        <div className="wrap stack" style={{ gap: 30 }}>
          <div className="stack" style={{ gap: 10 }}>
            <h2>What are missed calls costing you?</h2>
            <p style={{ fontSize: 20 }}>Drag the sliders to your own numbers. Use a typical job, not your biggest one.</p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="band">
        <div className="wrap stack" style={{ gap: 36 }}>
          <div className="stack measure">
            <h2>Imagine every one of those calls got answered</h2>
            <p>It asks what a good dispatcher would ask: what's wrong, how bad is it, where are you. Then it goes one of two ways.</p>
          </div>
          <div className="split" style={{ gap: 28 }}>
            <div className="convo" style={{ background: 'var(--pink)' }}>
              <h3 style={{ color: 'var(--red-d)' }}>It can't wait: your tech gets alerted</h3>
              <Convo lines={URGENT} color="var(--red-d)" />
            </div>
            <div className="convo" style={{ background: 'var(--sky)' }}>
              <h3>It can wait: it goes to your calendar</h3>
              <Convo lines={ROUTINE} color="var(--navy)" />
            </div>
          </div>
          <p className="small muted">Example calls with our made-up demo company, Tallow Creek Plumbing. On your line it books straight into your calendar.</p>
        </div>
      </section>

      <DemoSection />

      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>You run the plumbing. We run the phone.</h2>
            <p className="measure"><strong>Paying a call center by the minute?</strong> Your bill climbs in the weeks your phone is busiest. Here you know the price before the month starts.</p>
            <p className="measure"><strong>Tried setting up an AI app yourself?</strong> Then you know who ends up writing the scripts and fixing them. Here, that's us. <a href="/ai-receptionist-for-plumbers/">How it compares</a></p>
          </div>
          <ul className="list">
            <li><strong>Answered 24/7</strong> in your company's name, weekends and holidays too</li>
            <li><strong>Emergencies sorted</strong> from routine calls, using your rules</li>
            <li><strong>Your on-call tech alerted</strong> when it can't wait, following your rotation</li>
            <li><strong>Jobs booked</strong> straight onto your calendar</li>
            <li><strong>A summary after every call</strong>, so you know what came in</li>
            <li><strong>Missed call text back.</strong> If one still slips through, the caller gets a text. Switched on once your number is registered for business texting, usually 1 to 3 weeks</li>
            <li><strong>Changes made for you.</strong> New tech, new hours, new prices: just tell us</li>
          </ul>
        </div>
      </section>

      <section className="band sky" id="about">
        <div className="wrap split" style={{ alignItems: 'center' }}>
          <div className="panel" style={{ background: '#fff' }}>
            {SITE.ownerPhoto && <img src={SITE.ownerPhoto} alt="Andy Norman" width="480" height="480" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 8, marginBottom: 18 }} />}
            <p style={{ font: '800 34px/1.05 var(--cond)' }}>30+ years in field service</p>
            <p style={{ marginTop: 10 }}>From engineer on the road to running the service side.</p>
          </div>
          <div className="stack">
            <h2>Built by someone who's been the guy on the callout</h2>
            <p className="measure">I'm Andy Norman. I've spent more than 30 years in field service, from engineer to running the service side. I know what a missed job costs, and what it's like when the phone goes and both hands are full.</p>
            <p className="measure">I build your receptionist, I test it with you, and I'm who you email when something needs changing.</p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap stack" style={{ gap: 30 }}>
          <h2>{usd(PRICE.monthly)} a month. Two ways to start.</h2>
          <PriceCards />
          <p style={{ fontSize: 20 }} className="measure"><strong>Live in {PRICE.goLiveDays} days or your setup fee back.</strong> The clock starts when we have your details. It counts once your receptionist passes the test calls we agree with you. <a href="/pricing/">Full pricing</a></p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <h2>Straight answers about our plumbing answering service</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <Reviews />
      <BookBand />
    </>
  );
}
