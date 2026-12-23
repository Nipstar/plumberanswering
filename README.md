# answeringserviceforplumbers.com

US exact-match site for Antek Automation's done-for-you answering service for plumbers.

## Stack
- Next.js static export (`output: 'export'`) served as static assets by a Cloudflare Worker (`wrangler.jsonc`).
- `worker/index.js` handles `POST /api/web-call/` (creates a Retell web call for the in-browser demo) and redirects www to the bare domain.
- Website chat: Retell widget (public key + chat agent id in `lib/site.js`).
- Contact form posts to the n8n "Antek network lead" webhook with Cloudflare Turnstile.

## Cloudflare Workers Builds settings
- Branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Runtime secret on the Worker: `RETELL_API_KEY` (type Secret, not a build variable)

## Retell
- Voice demo agent: `agent_f1c213e5946a0c8a7089091429` (Tallow Creek Plumbing), on +1 737 339 9224 and the web demo, both `latest_published`.
- Chat agent: `agent_f5d6aed63ce2d02c2d28d1e55b`, books into Cal.com.
- Add `answeringserviceforplumbers.com` to the public key's allowed domains.

## Edit prices and contact details
Everything lives in `lib/site.js` (`SITE`, `PRICE`).

## Local
```
npm install
npm run dev        # Next dev server
npm run build      # static export to out/
npm start          # wrangler dev (needs .dev.vars with RETELL_API_KEY)
```

## SEO and GEO files
- `public/llms.txt`, `public/llms-full.txt`: AI-readable summary; update prices here too if they change.
- `public/og/*.png`, `public/logo.png`: built by `python3 scripts/make-og.py` (Pillow + fonttools).
- Structured data lives in `lib/seo.js` (site-wide graph in `app/layout.jsx`, per-page WebPage, BreadcrumbList, FAQPage, HowTo).
- `public/_headers`: security and cache headers.
