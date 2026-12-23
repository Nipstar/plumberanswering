import Script from 'next/script';
import { pageMeta, webPage, breadcrumbs, JsonLd } from '../../lib/seo';
import ContactForm from '../../components/ContactForm';
import { Reviews } from '../../components/Blocks';
import { SITE } from '../../lib/site';

const TITLE = 'Book a Call | Answering Service for Plumbers';
const DESC = 'Book a free call with Andy Norman to see whether a done-for-you answering service makes sense for your plumbing company.';
export const metadata = pageMeta({ path: '/book/', title: TITLE, description: DESC, og: 'book' });


// Same Cal.com event as the website chat agent books into.
const CAL = `(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", "30min", {origin:"https://cal.com"});
Cal.ns["30min"]("inline", { elementOrSelector:"#cal-inline", config: {"layout":"month_view"}, calLink: "antek-automation/30min" });
Cal.ns["30min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
Cal.ns["30min"]("on", { action: "bookingSuccessful", callback: function () { try { window.gtag && gtag("event", "generate_lead", { method: "cal_booking", page: "/book/" }); window.clarity && clarity("event", "cal_booking"); } catch (e) {} } });`;

export default function Book() {
  return (
    <>
      <JsonLd graph={[webPage({ path: '/book/', name: TITLE, description: DESC, og: 'book', type: 'ContactPage' }), breadcrumbs([['Home', '/'], ['Book a call', '/book/']])]} />
      <section className="band dark">
        <div className="wrap stack" style={{ gap: 18 }}>
          <h1>Book a call with Andy</h1>
          <p className="lead soft measure">Pick a time that suits you. Andy's in the UK, so his calls fall in the US morning to early afternoon. Times show in your own time zone.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div id="cal-inline" style={{ width: '100%', minHeight: 640, overflow: 'auto' }} />
          <Script id="cal-embed" strategy="lazyOnload" dangerouslySetInnerHTML={{ __html: CAL }} />
        </div>
      </section>
      <Reviews limit={3} tint />
      <section className="band">
        <div className="wrap split">
          <div className="stack">
            <h2>Rather send a message?</h2>
            <p className="measure">Tell Andy a bit about your company and he'll reply by email within one business day. Or write to <a href={'mailto:' + SITE.email}>{SITE.email}</a>.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
