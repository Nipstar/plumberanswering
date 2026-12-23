import ContactForm from '../../components/ContactForm';
import { pageMeta, webPage, breadcrumbs, JsonLd } from '../../lib/seo';
import { SITE } from '../../lib/site';

const TITLE = 'Contact | Answering Service for Plumbers';
const DESC = 'Get in touch with Andy Norman about a done-for-you answering service, speed to lead or follow-up calls for your plumbing company.';
export const metadata = pageMeta({ path: '/contact/', title: TITLE, description: DESC, og: 'book' });


export default function Contact() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/contact/', name: TITLE, description: DESC, og: 'book', type: 'ContactPage' }), breadcrumbs([['Home', '/'], ['Contact', '/contact/']])]} />
    <section className="band">
      <div className="wrap split">
        <div className="stack">
          <h1>Talk to Andy</h1>
          <p className="lead measure">Tell us a bit about your plumbing company and what happens to your calls now. Andy replies by email within one business day.</p>
          <p>Email: <a href={'mailto:' + SITE.email}>{SITE.email}</a></p>
          <p>Prefer to pick a time? <a href={SITE.bookUrl}>Book a call</a>.</p>
        </div>
        <ContactForm />
      </div>
    </section>
    </>
  );
}
