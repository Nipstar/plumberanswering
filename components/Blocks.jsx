import DemoCall from './DemoCall';
import { REVIEWS, GOOGLE } from '../lib/reviews';
import { SITE, PRICE, usd } from '../lib/site';

export function HeroArt() {
  return (
    <svg role="img" aria-label="A phone ringing on the floor of a sink cabinet beside a dripping pipe and a wrench" viewBox="0 0 720 660" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6cc4" /><stop offset="1" stopColor="#1b4c98" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef4fc" /><stop offset="1" stopColor="#9db4d2" /></linearGradient>
        <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123a7c" /><stop offset="1" stopColor="#0a2a5e" /></linearGradient>
      </defs>
      <rect width="720" height="660" fill="url(#wl)" />
      <path d="M0 0H70V470L0 540Z" fill="#143f85" />
      <path d="M0 540L70 470H720V660H0Z" fill="url(#fl)" />
      <path d="M150 0H690L650 92Q640 116 610 116H230Q200 116 190 92Z" fill="url(#st)" />
      <path d="M200 98Q208 116 230 116H610Q632 116 642 104Z" fill="#7f99bb" />
      <g fill="none">
        <path d="M430 110V290Q430 360 500 360Q570 360 570 290V262Q570 224 608 224H720" stroke="#0e3270" strokeWidth="58" transform="translate(14 14)" opacity=".55" />
        <path d="M430 110V290Q430 360 500 360Q570 360 570 290V262Q570 224 608 224H720" stroke="#7c97bb" strokeWidth="56" />
        <path d="M426 110V290Q426 356 498 356Q566 356 566 290V262Q566 220 606 220H720" stroke="#c4d4e8" strokeWidth="34" />
        <path d="M418 110V290Q420 344 470 354" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g fill="#e8eff8"><rect x="392" y="116" width="76" height="34" rx="6" /><rect x="392" y="262" width="76" height="34" rx="6" /><rect x="532" y="262" width="76" height="34" rx="6" /></g>
      <g fill="none" stroke="#a9bdd8" strokeWidth="13"><path d="M150 268C150 190 240 210 250 116" /><path d="M270 268C270 200 320 190 322 116" /></g>
      <ellipse cx="150" cy="330" rx="40" ry="17" fill="#8f1a10" /><ellipse cx="150" cy="324" rx="40" ry="17" fill="#e23a2b" />
      <ellipse cx="270" cy="330" rx="40" ry="17" fill="#0a2a5e" /><ellipse cx="270" cy="324" rx="40" ry="17" fill="#6fb1ff" />
      <g fill="#bfe0ff"><path d="M500 398c12 18 16 25 16 34a16 16 0 0 1-32 0c0-9 4-16 16-34z" /><path d="M500 466c7 11 10 16 10 21a10 10 0 0 1-20 0c0-5 3-10 10-21z" /></g>
      <ellipse cx="506" cy="548" rx="150" ry="28" fill="#6fb1ff" opacity=".55" />
      <g transform="translate(590 560) rotate(-17)"><rect x="0" y="-8" width="210" height="34" rx="12" fill="#d3281a" /><path d="M4 -26H-52Q-74 -26 -74 -6V2H-46V-4H4ZM4 44H-40Q-66 44 -70 22H-42Q-38 28 -28 28H4Z" fill="#dbe5f2" /><rect x="-22" y="-30" width="34" height="78" rx="6" fill="#a3b8d3" /></g>
      <g transform="translate(98 372) rotate(-9)">
        <rect x="10" y="14" width="196" height="330" rx="28" fill="#06204a" opacity=".5" /><rect width="196" height="330" rx="28" fill="#0b1524" /><rect x="9" y="9" width="178" height="312" rx="20" fill="#fff" />
        <text x="98" y="62" textAnchor="middle" fontFamily="Sofia Sans, sans-serif" fontSize="17" fill="#42536e">Incoming call</text>
        <text x="98" y="98" textAnchor="middle" fontFamily="Sofia Sans Condensed, sans-serif" fontWeight="800" fontSize="32" fill="#0b1b33">New customer</text>
        <text x="98" y="126" textAnchor="middle" fontFamily="Sofia Sans, sans-serif" fontSize="17" fill="#42536e">9:14 AM</text>
        <circle cx="56" cy="206" r="29" fill="#d3281a" /><circle cx="140" cy="206" r="29" fill="#14804a" />
      </g>
    </svg>
  );
}

export function DemoSection() {
  const ph = SITE.demoPhone;
  return (
    <section id="demo" className="band sun">
      <div className="wrap stack" style={{ gap: 26 }}>
        <h2>Don't take our word for it. Talk to it.</h2>
        <p className="lead measure">Press the button and you'll be through to the front desk of {SITE.demoCompany}, a made-up plumbing company. You'll hear exactly what your customers would hear.</p>
        <DemoCall />
        {ph && <p>Or call it: <a className="demo-num" href={'tel:' + ph.e164}>{ph.display}</a></p>}
        <div className="cards" style={{ fontSize: 20 }}>
          <p><strong>Try an emergency.</strong> Tell it a pipe burst and water's coming through the ceiling.</p>
          <p><strong>Try a regular job.</strong> Ask for someone to look at your water heater this week.</p>
          <p><strong>Ask what it costs.</strong> It will tell you, then offer to have Andy get in touch.</p>
        </div>
      </div>
    </section>
  );
}

export function PriceCards() {
  return (
    <div className="split" style={{ gap: 28 }}>
      <div className="card dark" style={{ background: 'var(--navy)' }}>
        <h3 style={{ fontFamily: 'var(--body)', fontSize: 24 }}>12 months</h3>
        <p className="price">{usd(PRICE.setup12)} setup</p>
        <p>Setup waived for our first {PRICE.foundingSpots} plumbing companies. You just pay the first month.</p>
      </div>
      <div className="card panel">
        <h3 style={{ fontFamily: 'var(--body)', fontSize: 24 }}>Month to month</h3>
        <p className="price">{usd(PRICE.setupMonthly)} setup</p>
        <p>{usd(PRICE.setupMonthly / 2)} to start and {usd(PRICE.setupMonthly / 2)} when you go live. Leave with 30 days' notice.</p>
      </div>
    </div>
  );
}

export function BookBand({ title = "Bring last week's missed calls. We'll show you what it would have done." }) {
  return (
    <section className="band dark">
      <div className="wrap stack" style={{ gap: 26, alignItems: 'flex-start' }}>
        <h2 style={{ fontSize: 'clamp(40px,5.6vw,84px)', lineHeight: 0.96 }}>{title}</h2>
        <div className="btns">
          <a className="btn" href={SITE.bookUrl}>Book a call with Andy</a>
          <a className="btn white" href="/#demo">Try the demo</a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="band dark">
      <div className="wrap split" style={{ alignItems: 'center' }}>
        <div className="stack" style={{ gap: 22 }}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          <p className="lead soft measure">{lead}</p>
          <div className="btns">
            <a className="btn" href={SITE.bookUrl}>Book a call with Andy</a>
            <a className="btn white" href="/#demo">Try the demo</a>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Faq({ items }) {
  // Structured data for these questions is emitted once per page in its JSON-LD graph (lib/seo.js faqPage).
  return (
    <div style={{ borderTop: '2px solid var(--ink)' }}>
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
      ))}
    </div>
  );
}

// Real Google reviews of Antek Automation. Deliberately no Review/AggregateRating schema:
// Google treats reviews a business shows about itself as self-serving markup.
export function Reviews({ limit = 5, tint = false }) {
  const list = REVIEWS.slice(0, limit);
  return (
    <section className={'band' + (tint ? ' sky' : '')} id="reviews">
      <div className="wrap stack" style={{ gap: 28 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 16 }}>
          <div className="stack" style={{ gap: 8 }}>
            <h2>What people say about working with Andy</h2>
            <p className="muted measure">Google reviews of {GOOGLE.name}, the company behind this service, from clients of its automation and AI voice agent work.</p>
          </div>
          <a href={GOOGLE.url} target="_blank" rel="noopener" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span style={{ font: '800 40px/1 var(--cond)', color: 'var(--navy)' }}>{GOOGLE.rating.toFixed(1)}</span>{' '}
            <span aria-hidden="true" style={{ color: 'var(--sun)', fontSize: 26, letterSpacing: 2 }}>★★★★★</span>
            <span className="small muted" style={{ display: 'block' }}>{GOOGLE.count} reviews on Google</span>
          </a>
        </div>
        <div className="cards">
          {list.map((r) => (
            <figure key={r.name} className="card panel" style={{ margin: 0, background: '#fff' }}>
              <span aria-label="5 out of 5 stars" style={{ color: 'var(--sun)', fontSize: 20, letterSpacing: 2 }}>★★★★★</span>
              <blockquote style={{ margin: 0 }}><p>{r.text}</p></blockquote>
              <figcaption style={{ marginTop: 'auto' }}><strong>{r.name}</strong> <span className="small muted">· Google review, {r.date}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
