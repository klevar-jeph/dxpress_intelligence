# DXPRESS Intelligence — Phase One Website Handover (Milestone 6)

Date: 3 December 2026
Status: implementation complete; publication blocked pending founder approval items below.

## 1. What has been delivered

Milestone 2 (approved design system):

- Deep Midnight Navy / Emerald Teal token set in `app/globals.css`, Manrope headings, Inter body copy.
- Motion system (GSAP + ScrollTrigger) with full `prefers-reduced-motion` fallbacks via `components/animations/motion-controller.tsx`.
- Homepage and Workforce Compliance showcase page.

Milestone 3 (core page system, 16 routes):

- Platform, Solutions overview, eight solution pages, Industries, Domiciliary Care, About, Integrations, Trust & Security, Partnerships.
- Shared hero, section, breadcrumb and footer components; responsible-use and limitation statements on every solution page.

Milestone 4 (resources and conversion):

- `/insights` with filterable/searchable explorer (`InsightsExplorer`), six source-derived articles at `/insights/[slug]`, two flagged `reviewRequired` for editorial review.
- `/faq` with fifteen approved FAQ entries from `content/faqs.ts` (CMS-ready typed data).
- `/request-demo`, `/early-access`, `/contact`, `/discovery-call` conversion routes using the shared `EnquiryForm`.

Milestone 5 (forms, security, legal and SEO utility):

- `POST /api/enquiry`: server-side Zod validation, honeypot and elapsed-time checks, per-IP rate limiting (Upstash when configured, in-memory otherwise), optional Cloudflare Turnstile, HubSpot lead delivery, Resend email notifications.
- Honest states only: 503 when HubSpot is unconfigured, 207 when email delivery is partial, 400/413/415/429 as appropriate. No simulated success anywhere.
- Draft legal pages: `/privacy`, `/cookies`, `/terms`, `/accessibility`, each carrying an internal-approval notice.
- Cookie consent stores real preferences in `localStorage` (`dxpress-cookie-consent-v1`); no optional analytics or marketing script is loaded because none is approved.
- SEO: per-route canonical metadata (`lib/seo/metadata.ts`), `app/sitemap.ts`, `app/robots.ts` (noindex by default), `app/opengraph-image.png`, `app/twitter-image.png`, `.env.example`.
- Custom `/404` and `/maintenance` pages.

## 2. Verification results (3 December 2026)

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npm.cmd run typecheck` | pass |
| Lint | `npm.cmd run lint` | pass |
| Production build | `npm.cmd run build` | pass, 43 routes prerendered |
| Browser tests | `npm.cmd run test:e2e` | 30/30 pass |

Test coverage includes WCAG 2.2 AA axe scans on core, resource, conversion and legal routes; 320px/390px reflow; no-JavaScript readability; enquiry validation and API honest states; cookie consent persistence; robots/sitemap/noindex defaults; and prohibited-language checks (no pricing, checkout, login, testimonials, guaranteed compliance or CQC rating claims).

Accessibility fixes made during acceptance: enquiry-form "optional" labels and the shield note raised from slate-500 to slate-600 (4.34:1 → AA compliant), and the cookie-preferences trigger gained a light-surface variant for the Cookie Notice page.

## 3. Founder approval required before publication

1. **Legal drafts** — `/privacy`, `/cookies`, `/terms`, `/accessibility` are drafts. Privacy needs actual controller contact details, lawful bases by purpose, retention periods, recipients, international transfer safeguards and complaint details. Terms and cookie notice need the same review. Marked on-page with amber "Internal approval" notices.
2. **Editorial review** — the two `reviewRequired` articles in `content/articles.ts` (DBS-related content; note DBS certificates have no universal statutory expiry date) must be reviewed before promotion.
3. **Indexing** — the site ships noindex. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` only when approved.
4. **Domain** — `NEXT_PUBLIC_SITE_URL` must be set to the production origin; canonical URLs, sitemap, robots and social images derive from it. The enquiry route currently builds `pageUri` from `https://dxpress.intelligence` as a placeholder.
5. **Provider credentials** (company-owned, not yet supplied) — see `.env.example`: HubSpot portal/form/token, Resend key and from-address, notification recipient, Cal.com booking URL, Turnstile keys, optional Upstash. Until supplied, the site correctly reports unconfigured states.
6. **Footer contact identity** — no postal address, phone number or LinkedIn URL is published because none was approved; add them to `content/navigation.ts` / `lib/site.ts` when supplied.

## 4. How to run

```powershell
npm.cmd install
npm.cmd run dev        # http://localhost:3000
npm.cmd run build      # production build
npm.cmd run test:e2e   # Playwright suite (starts dev server automatically)
```

Copy `.env.example` to `.env.local` and fill in approved values. Never commit `.env.local` (already gitignored).

## 3a. Cloudflare deployment (Workers, not Pages)

The site targets Cloudflare **Workers** via the OpenNext adapter (`@opennextjs/cloudflare`). Cloudflare's Next.js adapter for Pages (`@cloudflare/next-on-pages`) is deprecated and archived, and the site is not a static export because of `POST /api/enquiry`.

- Config: `wrangler.jsonc` (Worker name `dxpress-intelligence`, `nodejs_compat`, static assets from `.open-next/assets`), `open-next.config.ts`, `public/_headers` (immutable caching for `/_next/static/*`).
- Commands: `npm.cmd run preview` (build + run the real Worker locally), `npm.cmd run deploy` (build + deploy), `npm.cmd run upload` (upload without serving, for gradual rollouts).
- Domain: DNS is already on Cloudflare nameservers with imported records, so a custom domain can be attached to the Worker in the dashboard (`dxpress-intelligence.<your-zone>` or the root/apex as preferred).
- Environment: `NEXT_PUBLIC_*` values are build-time (Workers Builds → Build variables); server-side keys are runtime secrets (`wrangler secret put`).
- Rate limiting: the in-memory fallback is per-Worker-isolate, so `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` should be configured before launch.
- CI: connect the GitHub repository to Workers Builds; configure it to run `npm.cmd run lint`, `npm.cmd run typecheck` and `npm.cmd run build` before deploying.

## 5. Known limitations / deliberately deferred

- No live provider integrations until credentials are approved (honest unconfigured states in place).
- Rate limiting falls back to a single-instance in-memory store without Upstash; deploy behind a single instance or configure Upstash before launch.
- Legal pages remain visible as drafts with approval notices; hide or finalise them at publication time.
- Milestone-level conversion analytics are not wired because no analytics provider or consent-approved script exists yet; cookie preferences already expose Analytics/Marketing toggles for when one is approved.
