'use client';
import { useEffect } from 'react';
import { SITE } from '../lib/site';

// Fixed call-to-action bar on phones. Lifts the chat widget's floating button above it.
export default function MobileCta() {
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const lift = () => {
      if (!mq.matches) return;
      const bar = document.querySelector('.mcta');
      const h = bar ? bar.offsetHeight : 0;
      document.querySelectorAll('body > *').forEach((el) => {
        if (el === bar || el.closest?.('header,main,footer')) return;
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed') return;
        const b = parseFloat(cs.bottom);
        if (!Number.isNaN(b) && b < h + 4 && !el.dataset.lifted) {
          el.style.bottom = `${b + h}px`;
          el.dataset.lifted = '1';
        }
      });
    };
    lift();
    const mo = new MutationObserver(lift);
    mo.observe(document.body, { childList: true });
    const t = setInterval(lift, 1500);
    setTimeout(() => clearInterval(t), 15000);
    return () => { mo.disconnect(); clearInterval(t); };
  }, []);
  const ph = SITE.demoPhone;
  return (
    <div className="mcta" role="region" aria-label="Quick actions">
      {ph
        ? <a className="btn" href={'tel:' + ph.e164}>Call the demo</a>
        : <a className="btn" href="/#demo">Try the demo</a>}
      <a className="btn white" href={SITE.bookUrl}>Book a call</a>
    </div>
  );
}
