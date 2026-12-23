// Sends one named event to GA4 and Clarity when they're loaded. Safe to call when they aren't.
export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  try { window.gtag?.('event', name, params); } catch {}
  try { window.clarity?.('event', name); } catch {}
}
