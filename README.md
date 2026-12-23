# answeringserviceforplumbers.com

US exact-match site for Antek Automation's done-for-you answering service for plumbers.

## Stack
- Next.js static export (`output: 'export'`), deployed on Cloudflare Pages.
- `functions/api/web-call.js` is a Pages Function that creates a Retell web call for the in-browser demo.
- Website chat: Retell widget (public key + chat agent id in `lib/site.js`).
- Contact form posts to the n8n "Antek network lead" webhook with Cloudflare Turnstile.

## Cloudflare Pages settings
- Build command: `npm run build`
- Output directory: `out`
- Node: 20+
- Secret: `RETELL_API_KEY` (Antek workspace key, Production and Preview)

## Retell
- Voice demo agent: `agent_f1c213e5946a0c8a7089091429` (Tallow Creek Plumbing), on +1 737 339 9224 and the web demo, both `latest_published`.
- Chat agent: `agent_f5d6aed63ce2d02c2d28d1e55b`, books into Cal.com.
- Add `answeringserviceforplumbers.com` and `plumberanswering.pages.dev` to the public key's allowed domains.

## Edit prices and contact details
Everything lives in `lib/site.js` (`SITE`, `PRICE`).

## Local
```
npm install
npm run dev        # Next dev server
npm run build      # static export to out/
npm start          # wrangler pages dev out (tests the Function, needs .dev.vars with RETELL_API_KEY)
```
