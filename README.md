# Jenwear Website

Storefront for Jenwear, built with React, TypeScript, Vite, Sanity (CMS), Paystack (payments) and Airtable (orders and enquiries).

All client-specific branding and copy lives in `src/business/`. Anything still marked `TODO` is waiting on information from the client.

## Setup

1. Copy `.env.example` to `.env` and fill in every `TODO` value (Sanity, Paystack, Airtable).
2. Copy `studio/.env.example` to `studio/.env` and fill in the Sanity project ID.
3. Install and run:

```bash
npm install
npm run dev
```

The app refuses to run API calls while a required value is missing or still `TODO`. The error message names the variable to set.

## Commands

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

Studio:

```bash
cd studio
npm install
npm run dev        # local studio
npx sanity deploy  # first deploy creates the hosted studio for Jenwear
```

## Main project areas

```text
src/
  business/      brand config, content, theme (client-specific, edit here)
  components/    shared UI and navigation
  layouts/       shared page shell
  pages/         route-level page components
  sections/      page sections
  lib/           utilities, Sanity client, theme CSS helper
  store/         cart and content providers
api/             server handlers (Paystack, Airtable, Sanity proxy, enquiries)
netlify/         Netlify function wrappers around api/
studio/          Sanity content studio
```

## Deployment

Build with `npm run build` and deploy `dist/` to Netlify or Vercel. Set every variable from `.env.example` in the host's dashboard, since the local `.env` is not deployed.
