import ContactForm from '../../components/ContactForm';
import { SITE } from '../../lib/site';

export const metadata = {
  title: 'Contact | Answering Service for Plumbers',
  description: 'Get in touch with Andy Norman about a done-for-you answering service, speed to lead or follow-up calls for your plumbing company.',
  alternates: { canonical: '/contact/' },
};

export default function Contact() {
  return (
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
  );
}
