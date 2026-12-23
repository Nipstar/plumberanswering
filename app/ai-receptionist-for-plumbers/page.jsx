import { PageHero, BookBand, DemoSection } from '../../components/Blocks';

export const metadata = {
  title: 'AI Receptionist for Plumbers, Done for You',
  description: 'An AI receptionist for plumbers that you don\'t have to set up. Compared with self-serve AI apps and per-minute answering services. Built, trained and managed for you.',
  alternates: { canonical: '/ai-receptionist-for-plumbers/' },
};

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
      <BookBand />
    </>
  );
}
