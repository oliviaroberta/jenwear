# Jenwear Website

Storefront for Jenwear. React, TypeScript and Vite on the frontend. Sanity is the CMS, Paystack takes payments, and Airtable stores orders and enquiries. Everything runs on one Cloudflare Worker with Static Assets.

All client-specific branding and copy lives in `src/business/`. Anything still marked `TODO` is waiting on information from the client.

## How it fits together

- `dist/` (the Vite build) is served as static files by the Worker's Static Assets binding. Unknown paths such as `/about` return `index.html`.
- `/api/*` runs `worker/index.js`, which calls the handlers in `api/`. Those handlers are the same ones the Vite dev server uses.
- Security headers come from `public/_headers` for static files, and from the Worker for API responses.

## Environment variables

| Name                                                                       | Type       | Where it is set                                                                             |
| -------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_SANITY_API_VERSION` | Public     | `.env` (build and Vite dev), `vars` in `wrangler.jsonc` (Worker)                            |
| `SITE_URL`                                                                 | Public     | `.env` (Vite dev), `vars` in `wrangler.jsonc` (production). Used for the Paystack callback. |
| `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME`, `AIRTABLE_ENQUIRIES_TABLE_NAME` | Config     | `.env`, and `vars` in `wrangler.jsonc`                                                      |
| `PAYSTACK_SECRET_KEY`                                                      | **Secret** | `npx wrangler secret put` (production), `.dev.vars` (local)                                 |
| `AIRTABLE_ACCESS_TOKEN`                                                    | **Secret** | `npx wrangler secret put` (production), `.dev.vars` (local)                                 |

Values starting with `TODO` count as missing. The app then refuses to call the affected service and returns a message that names the variable. It never shows the value.

## Local development

**Daily work: Vite on port 5173.** The `/api` routes run inside the Vite dev server, reading `.env`.

```bash
npm install
cp .env.example .env     # fill in the TODO values
npm run dev
```

**Checking the Worker: `wrangler dev` on port 8787.** Run this before every deploy. It builds `dist/` and runs the Worker with `.dev.vars`.

```bash
cp .dev.vars.example .dev.vars   # fill in the TODO values and the two secrets
npm run preview
```

Keep `.env` and `.dev.vars` in step. `.env` feeds the build and Vite. `.dev.vars` feeds the Worker.

## Scripts

| Script            | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Vite dev server with the API routes built in          |
| `npm run build`   | Type-checked production build into `dist/`            |
| `npm run preview` | Build, then `wrangler dev` (Worker plus static files) |
| `npm run deploy`  | Build, then `wrangler deploy` to Cloudflare           |
| `npm run lint`    | ESLint                                                |

## Deploy to Cloudflare Workers

1. **Log in to Cloudflare** (once per machine):
   ```bash
   npx wrangler login
   ```
2. **Set the public production values** in `wrangler.jsonc` under `vars`: the Sanity project ID, `SITE_URL` (the full public address, e.g. `https://www.example.com`, with no trailing slash), and the Airtable base ID. Replace every `TODO`.
3. **Set the same Sanity values in `.env`.** The frontend is built from `.env`, so `VITE_SANITY_PROJECT_ID` must match the value in `wrangler.jsonc`.
4. **Add the secrets** (each command prompts for the value and stores it encrypted in Cloudflare):
   ```bash
   npx wrangler secret put PAYSTACK_SECRET_KEY
   npx wrangler secret put AIRTABLE_ACCESS_TOKEN
   ```
5. **Test locally** with `npm run preview` (see above).
6. **Deploy:**
   ```bash
   npm run deploy
   ```
   Wrangler prints the `*.workers.dev` URL. To use your own domain, add it under the Worker's Settings, then Domains & Routes in the Cloudflare dashboard, and make sure `SITE_URL` matches it.
7. **Check Paystack.** The Paystack callback goes to `${SITE_URL}/checkout/success`. Confirm the Paystack account is on live keys only when you are ready to take real payments.

Sanity Studio is deployed separately from `studio/`. See `studio/README.md`.

## Limits to know about

- **CPU time per request.** On the Workers Free plan the limit is 10 ms of CPU per request. Waiting on Sanity, Paystack or Airtable does not count, but large JSON responses do. On the Workers Paid plan the default CPU limit is 30 seconds per request.
- **Requests per day.** The Free plan allows 100,000 Worker requests per day. Static files are served without running the Worker.
- **Subrequests.** Each request can make up to 50 outbound calls. Checkout uses two.

## Project layout

```text
src/
  business/      brand config, content, theme (client-specific, edit here)
  components/    shared UI and navigation
  layouts/       shared page shell
  pages/         route-level page components
  sections/      page sections
  lib/           utilities, Sanity client, theme CSS helper
  store/         cart and content providers
api/             server handlers (Paystack, Airtable, Sanity proxy, enquiries) and config.js
worker/          Cloudflare Worker entry (routes /api/* to api/)
public/          static files, including _headers and placeholder images
studio/          Sanity content studio
wrangler.jsonc   Worker and static assets configuration
```
