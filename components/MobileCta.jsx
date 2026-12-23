'use client';
import { useEffect } from 'react';
import { SITE } from '../lib/site';

// Fixed call-to-action bar on phones. Lifts the chat widget's floating button above it.
export default function MobileCta() {
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    // Finds fixed elements anywhere on the page, including inside shadow roots
    // (the Retell chat widget renders its button there), and lifts any that sit
    // at the bottom of the screen so they clear this bar.
    const lift = () => {
      const bar = document.querySelector('.mcta');
      if (!bar) return;
      const h = mq.matches ? bar.offsetHeight : 0;
      const seen = [];
      const walk = (root) => {
        root.querySelectorAll('*').forEach((el) => {
          if (el.shadowRoot) walk(el.shadowRoot);
          if (bar.contains(el) || el.closest?.('header,main,footer')) return;
          const cs = getComputedStyle(el);
          if (cs.position !== 'fixed') return;
          if (el.dataset.liftBase === undefined) {
            const b = parseFloat(cs.bottom);
            if (Number.isNaN(b) || b > 200) return;
            el.dataset.liftBase = String(b);
          }
          seen.push(el);
        });
      };
      walk(document);
      seen.forEach((el) => {
        const base = parseFloat(el.dataset.liftBase);
        el.style.setProperty('bottom', `${base + h}px`, 'important');
      });
    };
    lift();
    const mo = new MutationObserver(() => requestAnimationFrame(lift));
    mo.observe(document.body, { childList: true, subtree: true });
    mq.addEventListener?.('change', lift);
    const t = setInterval(lift, 1000);
    const stop = setTimeout(() => clearInterval(t), 20000);
    return () => { mo.disconnect(); clearInterval(t); clearTimeout(stop); mq.removeEventListener?.('change', lift); };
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
