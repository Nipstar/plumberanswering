'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '../lib/track';
import Script from 'next/script';
import { LEAD_WEBHOOK, TURNSTILE_SITE_KEY, SITE } from '../lib/site';

// Posts to the shared n8n "Antek network lead" workflow, which checks Turnstile server-side,
// saves the lead, pushes it to HighLevel and emails Andy.
export default function ContactForm({ need = 'Answering service', pkg = 'none' }) {
  const [state, setState] = useState('ready'); // ready | sending | sent | error
  const box = useRef(null);

  useEffect(() => {
    const render = () => {
      if (window.turnstile && box.current && !box.current.dataset.done) {
        box.current.dataset.done = '1';
        window.turnstile.render(box.current, { sitekey: TURNSTILE_SITE_KEY });
      }
    };
    render();
    const t = setInterval(render, 500);
    return () => clearInterval(t);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const q = new URLSearchParams(location.search);
    const body = {
      site: location.hostname, source: 'answeringserviceforplumbers', site_type: 'ai',
      name: f.get('name'), business: f.get('business'), email: f.get('email'), phone: f.get('phone'),
      need: f.get('need') || need, message: f.get('message'), package: pkg,
      consent: f.get('consent') ? 'yes' : 'no', website: f.get('website'),
      page_url: location.href, utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || '',
      cf_turnstile_response: f.get('cf-turnstile-response') || '',
    };
    setState('sending');
    try {
      const res = await fetch(LEAD_WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      setState(res.ok ? 'sent' : 'error');
      if (res.ok) track('generate_lead', { method: 'contact_form', page: location.pathname });
    } catch {
      setState('error');
    }
    window.turnstile?.reset(box.current);
  }

  if (state === 'sent') {
    return <div className="panel"><h3>Thanks, that's with Andy.</h3><p style={{ marginTop: 10 }}>He'll reply within one business day. Check your inbox for a note from {SITE.email}.</p></div>;
  }

  return (
    <form onSubmit={submit} className="panel stack" style={{ gap: 16 }}>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" />
      <label className="f" htmlFor="cf-name">Your name<input id="cf-name" name="name" type="text" autoComplete="name" required /></label>
      <label className="f" htmlFor="cf-business">Plumbing company<input id="cf-business" name="business" type="text" autoComplete="organization" /></label>
      <label className="f" htmlFor="cf-email">Email<input id="cf-email" name="email" type="email" autoComplete="email" required /></label>
      <label className="f" htmlFor="cf-phone">Cell number (optional)<input id="cf-phone" name="phone" type="tel" autoComplete="tel" /></label>
      <label className="f" htmlFor="cf-need">Interested in
        <select id="cf-need" name="need" defaultValue={need}>
          <option>Answering service</option>
          <option>Speed to lead</option>
          <option>Follow-up calls</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="f" htmlFor="cf-message">Anything we should know?<textarea id="cf-message" name="message" rows="4" /></label>
      <label className="hp" htmlFor="cf-website" aria-hidden="true">Website<input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      <label className="chk" htmlFor="cf-consent"><input id="cf-consent" name="consent" type="checkbox" required />I'm happy for Andy at Antek Automation to contact me about this by email or phone.</label>
      <div ref={box} />
      <button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send it to Andy'}</button>
      {state === 'error' && <p role="alert">That didn't go through. Email {SITE.email} and Andy will pick it up.</p>}
    </form>
  );
}
