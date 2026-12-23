// Cloudflare Worker: serves the static export in ./out and handles POST /api/web-call/
// Creates a Retell browser call to the Tallow Creek demo agent and returns its access token.
// Needs the Worker secret RETELL_API_KEY (Settings, Variables and Secrets, type Secret).

const AGENT_ID = 'agent_f1c213e5946a0c8a7089091429';
const ALLOWED = ['https://answeringserviceforplumbers.com', 'https://www.answeringserviceforplumbers.com'];
const DEV = /^https:\/\/([a-z0-9-]+-)?plumberanswering\.[a-z0-9-]+\.workers\.dev$/;

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function webCall(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED.includes(origin) && !DEV.test(origin)) return json({ error: 'forbidden' }, 403);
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.answeringserviceforplumbers.com') {
      url.hostname = 'answeringserviceforplumbers.com';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/web-call' || url.pathname === '/api/web-call/') return webCall(request, env);
    return env.ASSETS.fetch(request);
  },
};
