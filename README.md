# BackpackYourTrip

Premium marketing site for **BackpackYourTrip** — a personalised travel itinerary-planning studio.

**You Dream. We Plan. You Travel.**

We research destinations and craft custom day-wise itineraries. Customers book flights, stays and tickets independently. We do not sell tour packages.

## Stack

- Next.js (App Router) exported as static HTML (`output: "export"`)
- React + TypeScript
- Three.js r149 for the home hero scene (ThreeUI `TempleNightScene`)

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

This writes the static site to `out/`. To preview that output locally, serve it with a
clean-URL static server (for example `npx serve out`, which also resolves `/about` to
`about/index.html`).

## Project layout

- `app/` — one folder per page (`app/about/page.tsx`, `app/pricing/page.tsx`, …); `app/layout.tsx` holds the document shell, metadata and the shared scripts; `app/globals.css` holds all styles
- `components/SiteFooter.tsx` — the shared footer, used by every page
- `components/TempleNightHero.tsx` — the home hero's animated 3D background
- `lib/site.ts` — contact details (email, phone, WhatsApp, Instagram, address)
- `lib/temple-night/templeNightRenderer.js` — ThreeUI renderer source, unmodified
- `public/` — static assets served as-is (`assets/`, `script.js`, `chat-summary.js`, `robots.txt`, `sitemap.xml`, `llms.txt`)

## Shared footer

Edit `components/SiteFooter.tsx` once and every page updates. Pages render it with:

```tsx
import { SiteFooter } from "@/components/SiteFooter";
// ...
<SiteFooter />
```

## Configure contact details

Edit `lib/site.ts`. The footer reads its contact details from there.

Note: some page content still contains the contact values literally (contact-page cards, WhatsApp links in `app/contact/page.tsx`). `public/script.js` overwrites the `data-config` elements from `window.SITE_CONFIG` (which is generated from `lib/site.ts`) when the page loads, but the literal values remain in the HTML. Keep those in sync with `lib/site.ts` when you change them.

## Hero scene

The home hero background is ThreeUI's `TempleNightScene` (`temple-night`, Three.js r149).

- `lib/temple-night/templeNightRenderer.js` — registered renderer source, unmodified
- `components/TempleNightHero.tsx` — client component that loads the renderer and runs the render loop (resize, pointer, visibility)
- Scene CSS lives in `app/globals.css` under "ThreeUI Temple Night scene"

If WebGL is unavailable, the hero falls back to its photograph.

## Deploy on Vercel

Import this folder as a project, or from the CLI:

```bash
npx vercel
```

`vercel.json` sets clean URLs and basic security and cache headers. Vercel detects the
Next.js static export and builds it with `npm run build`.

## Form submissions

The enquiry form validates on the client, then emails you via
[Web3Forms](https://web3forms.com) (`https://api.web3forms.com/submit`).

1. Create an access key at https://web3forms.com (use `backpackyourtrip@gmail.com`).
2. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` (see `.env.example`).
3. Restart `npm run dev` / redeploy so the key is baked into the static build.

## Sections

- Sticky navigation + mobile menu
- Full-bleed cinematic hero
- Introduction & business model
- Services
- How it works (3 steps)
- Why BackpackYourTrip
- Who it's for
- Destination inspiration gallery
- About
- FAQ accordion
- Final CTA
- Enquiry form + footer
- Floating WhatsApp button
