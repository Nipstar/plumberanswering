'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '../lib/track';

// Browser call to the Tallow Creek demo agent. /api/web-call (a Cloudflare Pages Function)
// creates the call with the Retell key, so the key never reaches the browser.
export default function DemoCall({ light = false }) {
  const client = useRef(null);
  const [state, setState] = useState('idle'); // idle | connecting | live | error

  useEffect(() => () => client.current?.stopCall(), []);

  async function start() {
    setState('connecting');
    try {
      const res = await fetch('/api/web-call/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: location.pathname }) });
      if (!res.ok) throw new Error('start failed');
      const { access_token } = await res.json();
      const { RetellWebClient } = await import('retell-client-js-sdk');
      const c = new RetellWebClient();
      client.current = c;
      c.on('call_started', () => { setState('live'); track('demo_web_call_started', { page: location.pathname }); });
      c.on('call_ended', () => setState('idle'));
      c.on('error', () => { setState('error'); c.stopCall(); });
      await c.startCall({ accessToken: access_token });
    } catch {
      setState('error');
    }
  }

  function stop() {
    client.current?.stopCall();
    setState('idle');
  }

  const live = state === 'live' || state === 'connecting';
  return (
    <div className="talk">
      {live
        ? <button type="button" className="btn navy" onClick={stop}>End the call</button>
        : <button type="button" className={light ? 'btn white' : 'btn'} onClick={start}>Talk to it now</button>}
      <span className="status" aria-live="polite">
        {state === 'connecting' && 'Connecting. Allow your microphone when asked.'}
        {state === 'live' && 'You are through. Play a customer of Tallow Creek Plumbing.'}
        {state === 'error' && 'That did not connect. Check your microphone and try again.'}
      </span>
    </div>
  );
}
