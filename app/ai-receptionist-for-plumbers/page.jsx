import { PageHero, BookBand, DemoSection , Faq, Reviews } from '../../components/Blocks';
import { pageMeta, webPage, breadcrumbs, JsonLd, faqPage, SVC_ID } from '../../lib/seo';

const TITLE = 'AI Receptionist for Plumbers, Done for You';
const DESC = 'An AI receptionist for plumbers you don\'t have to set up. How it compares with self-serve AI apps and per-minute answering services. Built and run for you.';
export const metadata = pageMeta({ path: '/ai-receptionist-for-plumbers/', title: TITLE, description: DESC, og: 'ai-receptionist' });

const FAQ = [
  ['What is an AI receptionist for plumbers?', 'A voice agent that answers your business line, talks to callers in plain English, works out what they need and how urgent it is, and books the job or alerts your on-call tech. Ours is built and run for you.'],
  ['How is this different from a self-serve AI receptionist app?', 'The apps give you the tools and leave the setup, scripts and fixes to you. We do the setup, train it on your company, test it with you and make every change after.'],
  ['Is an AI receptionist better than a traditional answering service?', 'It answers instantly at any hour, never puts callers on hold and costs a flat monthly price. Traditional services use human operators reading a script and usually bill per minute or per call.'],
  ['Does it tell callers it is AI?', 'Yes, if they ask. It never pretends to be a person or to be you.'],
  ['Can I hear it before I buy?', 'Yes. Call the demo line or use the browser demo on the home page to talk to Tallow Creek Plumbing, our made-up demo company.'],
];


const ROWS = [
  ['Who sets it up', 'You, from a template', 'Their operators read a script', 'We build it around your company'],
  ['Knows your services and rules', 'If you write them in', 'Rarely', 'Yes, trained at setup'],
  ['Emergency triage', 'Basic, if you configure it', 'Message taking', 'Your rules, your on-call rotation'],
  ['Changes', 'You make them', 'Ticket to support', 'Email us and it\'s done'],
  ['Billing', 'Monthly plus usage', 'Per minute or per call', 'Flat monthly, 1,000 minutes'],
];

export default function AiReceptionist() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/ai-receptionist-for-plumbers/', name: TITLE, description: DESC, og: 'ai-receptionist', about: SVC_ID }), breadcrumbs([['Home', '/'], ['AI receptionist', '/ai-receptionist-for-plumbers/']]), faqPage(FAQ)]} />
      <PageHero eyebrow="AI receptionist for plumbers" title="An AI receptionist you don't have to build yourself"
        lead="Most AI answering apps hand you the tools and leave the setup to you. We do the setup, the training, the testing and every change after." />
      <section className="band">
        <div className="wrap stack" style={{ gap: 28 }}>
          <h2>How the three options compare</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
              <thead><tr>{['', 'Self-serve AI app', 'Traditional answering service', 'Done for you (us)'].map((h) => <th key={h} style={{ textAlign: 'left', padding: '12px 10px', borderBottom: '2px solid var(--ink)' }}>{h}</th>)}</tr></thead>
              <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ padding: '12px 10px', borderBottom: '1px solid var(--line)', fontWeight: i === 0 || i === 3 ? 700 : 400 }}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="small muted">General comparison. Individual providers vary.</p>
        </div>
      </section>
      <section className="band sky">
        <div className="wrap split">
          <h2>Same technology. The work done for you.</h2>
          <div className="stack">
            <p className="measure">Your receptionist runs on the same kind of voice AI as the self-serve apps. The difference is who does the work. We learn how your company runs, write and test its rules, and keep it right as you grow.</p>
            <p className="measure">It never pretends to be you, never quotes a price you didn't give it, and tells callers it's an AI if they ask.</p>
          </div>
        </div>
      </section>
      <DemoSection />
      <section className="band">
        <div className="wrap split">
          <h2>AI receptionist questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <Reviews limit={3} tint />
      <BookBand />
    </>
  );
}
