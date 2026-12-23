// Cloudflare Pages Function: POST /api/web-call/
// Creates a Retell browser call to the Tallow Creek demo agent and returns its access token.
// Needs the secret RETELL_API_KEY set in the Pages project (Settings, Variables and Secrets).

const AGENT_ID = 'agent_f1c213e5946a0c8a7089091429';
const ALLOWED = ['https://answeringserviceforplumbers.com', 'https://www.answeringserviceforplumbers.com', 'https://plumberanswering.pages.dev'];

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  const ok = ALLOWED.includes(origin) || /^https:\/\/[a-z0-9-]+\.plumberanswering\.pages\.dev$/.test(origin);
  if (!ok) return json({ error: 'forbidden' }, 403);
  if (!env.RETELL_API_KEY) return json({ error: 'not configured' }, 500);

  let page = '';
  try { page = String((await request.json()).page || '').slice(0, 200); } catch { /* no body */ }

  // latest_published, so website callers never hear an unfinished draft.
  const res = await fetch('https://api.retellai.com/v3/create-web-call', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + env.RETELL_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ agent_id: AGENT_ID, agent_version: 'latest_published', metadata: { page, source: 'answeringserviceforplumbers.com' } }),
  });
  if (!res.ok) return json({ error: 'retell' }, 502);
  const data = await res.json();
  return json({ access_token: data.access_token });
}

export const onRequest = () => json({ error: 'method' }, 405);
