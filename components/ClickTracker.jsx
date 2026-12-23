'use client';
import { useEffect } from 'react';
import { track } from '../lib/track';

// One listener for the clicks worth counting: the demo phone number and "book a call" links.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) track('demo_phone_tap', { page: location.pathname });
      else if (href === '/book/' || href.endsWith('/book')) track('book_click', { page: location.pathname, text: a.textContent.trim().slice(0, 60) });
      else if (href === '/#demo') track('demo_link_click', { page: location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
