# Phase One requirements cross-reference

**Source:** `reference/phase-one-brief.txt` (Phase One website development brief & content specification, v2.1, 27 November 2026)
**Date:** 6 December 2026
**Method:** every claim below is verified against the repository (code/tests), the automated test suite (30/30 passing, `npm.cmd run test:e2e`) or the production site at `https://dxpressintelligence.com`.

**Status key:** ✅ delivered · ⚠️ approved deviation · 🟡 pending founder decision · ❌ not implemented

---

## 1 | Brand and navigation

| Brief requirement | Delivered | Status |
|---|---|---|
| Brand DXPRESS Intelligence; legal entity DXPRESS LIMITED | Used site-wide; footer states "trading brand of DXPRESS LIMITED. © 2026 DXPRESS LIMITED" | ✅ |
| Tagline "Predict. Prevent. Protect."; descriptor "Workforce Risk Intelligence & Operational Assurance" | Hero, footer, meta titles | ✅ |
| Palette (brief: `#102C42`/`#117E73`/`#F4F7FA`/`#243746`) | Founder-supplied palette of 30 Nov 2026 (`#0B1F33`, `#0D9488`, `#FFFFFF`, `#F1F5F9`, `#334155`) supersedes the brief per agreed sources of truth; WCAG AA contrast preserved | ⚠️ approved |
| Manrope headings; Inter body | Self-hosted woff2 on production | ✅ |
| Primary CTA "Book a Discovery Call"; secondary "Request a Demonstration" | Header persistent CTA + all specified sections | ✅ |
| Logo, colours, typography, favicon approved | Founder-supplied logo and `favicon.ico` live on production (6 Dec 2026) | ✅ |
| Navigation: Home · Platform (Overview, Integrations, Management intelligence) · Solutions (overview + 8) · Industries (overview, Domiciliary care) · Resources (Insights, FAQs, Demonstrations, Early access) · Company (About, Trust and Security, Partnerships, Contact) | Exact match in `content/navigation.ts`; asserted by tests 19, 25, 26 | ✅ |
| No public pricing, checkout, payment or customer login | Asserted by tests 8 and 23 on every core/resource/conversion route | ✅ |
| Concept demonstrator screenshots labelled fictional data | Illustration components carry visible "Concept · Fictional data" labels (test 25) | ✅ |

## 2 | Homepage copy

All eleven specified sections are published in order with the specified headings and CTAs: hero ("See workforce risks before they become business problems."), "Your workforce. Your operations. One connected perspective.", "Intelligence designed around your business", "Understand the risks behind the records", "From workforce information to preventive action", "Built around regulated organisations", "Designed to complement your existing technology", "Responsible intelligence. Informed decisions.", "Explore the platform concept", "Let's understand your workforce challenges". Hero headline and concept label asserted by test 25. → ✅

## 3 | Platform overview

All thirteen specified modules are present (Executive Intelligence Dashboard → Audit and Activity History) with the closing qualification paragraph and both CTAs. Asserted by test 4. → ✅

## 4 | Solutions

Overview ("Intelligence for the challenges that matter.") plus all eight dedicated pages with the specified headlines, capability copy and per-page CTAs. Asserted by tests 2 and 3. → ✅

## 5 | Industries and domiciliary care

Overview and domiciliary-care page delivered with the specified sections; future sectors presented strictly as potential opportunities, not available products (test 5). → ✅

## 6 | Company, integrations and trust

About (mission, vision, principles), Integrations, Trust and Security (explainability, no regulatory certification/ratings guarantees, fictional-data qualifications) and Partnerships all delivered with specified CTAs. Asserted by test 6. → ✅

## 7 | Demonstration, early access and resources

Guided-demonstration and early-access pages with the specified "no purchase commitment"/"no guarantee of a pilot place" qualifications (test 13). Insights categories delivered as specified (test 10). **"Subscribe to Insights" is not implemented** — no newsletter/subscribe functionality exists anywhere in the codebase. → ❌ (see Outstanding decisions)

## 8 | Launch articles

All six specified articles published with their sub-sections and source-derived content; related links verified (test 11). DBS article retains the "no universal statutory expiry date" statement and gov.uk reference. → ✅

## 9 | Frequently asked questions

All fifteen specified questions and answers rendered as accessible disclosures (test 12). → ✅

## 10 | Contact, booking and forms

| Brief requirement | Delivered | Status |
|---|---|---|
| Required: first/last name, business email, organisation | Present and validated | ✅ |
| Optional: job title, industry (care, healthcare, staffing, technology, other) | Present | ✅ |
| Workforce size optional: 1–20; 21–50; 51–150; 151–300; over 300 | Exact values in `lib/validation/enquiry.ts` | ✅ |
| Locations optional: 1; 2–5; 6–15; over 15 | Values unchanged; select labels clarified to "1 location … Over 15 locations" (6 Dec 2026) | ✅ |
| Enquiry type required: demo, discovery, early access, partnership, general; same component reused with pre-selection | Single validated `enquiry-form.tsx` reused across routes with pre-selected type | ✅ |
| Requirements free text + sensitive-data warning | Present on all conversion forms (test 13) | ✅ |
| Privacy link; separate optional unticked marketing consent | Privacy Notice link + `marketingConsent` defaults `false` | ✅ |
| Booking collects minimum details only; honest state | Discovery-call page states booking is not yet connected (test 16) | 🟡 Cal URL |
| Server-side validation, no sensitive data stored client-side | Zod schema; API rejects invalid payloads (tests 14, 15) | ✅ |

## 11 | Automated emails and microcopy

Five confirmation templates implemented with the specified subjects/bodies (general, discovery call, demonstration, early access, partnership) in `lib/email/templates.ts`; internal alert + confirmation flow verified end-to-end in production. Interface wording ("Submit Enquiry", success/error strings, "We couldn't find any matching resources…") delivered. Custom 404 (test 22) and maintenance page (`/maintenance`, exact brief copy) delivered. → ✅

## 12 | Footer and legal content

Footer: brand paragraph, tagline, Platform / Industries / Company / Resources / Legal columns matching the brief, plus Discovery call link. Legal: Privacy Notice, Cookie Notice, Website Terms, Accessibility — all four published as approved notices without internal draft markers (test 18). **"Connect" column:** LinkedIn omitted because no actual company URL exists yet (brief: "Use actual social links only"); Subscribe to Insights not implemented (see §7). → ✅ with noted omissions

## 13 | SEO and marketing

| Brief requirement | Delivered | Status |
|---|---|---|
| Unique titles + meta descriptions per URL (24 rows) | `lib/seo/metadata.ts`, verified live | ✅ |
| Readable URLs, canonical tags | Canonical asserted (test 21) | ✅ |
| Sitemap, robots | Generated; indexing disabled by default (`noindex, nofollow`, robots disallow-all) until launch approval (test 20) | ✅ |
| Social metadata / preview image | `opengraph-image.png` + `twitter-image.png` = accurate homepage screenshot (1904×904) | ✅ |
| Keyword themes | Present in copy; search-intent/volume validation explicitly required by brief — not performed | 🟡 |
| LinkedIn company profile copy; launch announcement | Text deliverables in the brief for founder use (not site pages) | ✅ provided |

## 14 | Technical delivery and acceptance

| Area | Evidence | Status |
|---|---|---|
| Design: approved assets, concept labels | Founder logo/favicon live; concept labels asserted | ✅ |
| Accessibility: WCAG 2.2 AA, keyboard/contrast/labels/focus | axe-core automated pass on every route + keyboard/focus tests (25, 26) + 320px reflow (28) | ✅ |
| Performance: optimised assets, Core Web Vitals | Self-hosted fonts, compressed web logo (28 KB), static edge delivery; **field CWV measurement not possible without analytics** | 🟡 |
| Browser support: Chrome, Safari, Edge, Firefox | Automated tests run on Chromium only; other browsers need a manual pass | 🟡 |
| CMS: founder can edit routine content; staging/production separation | **No CMS** — content lives in code/repo; staging is local dev only, production is live | ⚠️ deviation |
| Security: HTTPS, secure forms, spam protection, least privilege | Cloudflare HTTPS, server-side validation, Cloudflare Turnstile (host-bound), secrets in environment only | ✅ |
| Booking and leads: end-to-end enquiry, confirmations, internal alerts, lead tracking | Resend confirmations + internal alerts, HubSpot lead with source/status, one disclosed test lead filed in production | ✅ |
| Privacy: notices, cookie controls, optional marketing consent, no sensitive data | Approved notices; consent banner with real preference storage (test 17); no sensitive fields collected | ✅ |
| SEO: metadata, canonical, sitemap, robots, Search Console, social previews | All delivered except Search Console (needs founder Google account) | 🟡 |
| Email: company-controlled domain, SPF/DKIM/DMARC | Resend domain `dxpressintelligence.com` verified (DNS records); `EMAIL_FROM` uses the verified domain | ✅ |
| Operations: domain, hosting, repository, backups/recovery | Cloudflare Workers + zone; GitHub repository (source of record, history = backup); no server-side data to back up; `docs/milestone-6-handover.md` | ✅ |
| Ownership: written IP, licences, maintenance, credentials, handover | Handover documentation delivered; commercial/credential transfer is founder-side | 🟡 |
| Commercial: no public pricing, checkout or live-platform claims | Asserted by tests 8 and 23; concept qualifications on all product pages | ✅ |

## Launch checklist (brief §14)

| Checklist item | Status |
|---|---|
| Brand clearance, logo, colours, typography, favicon approved | ✅ (founder assets live 6 Dec 2026) |
| All pages, articles, FAQ, footer, links reviewed; regulatory claims checked | ✅ automated; founder spot-review remains |
| Forms, booking, confirmations, lead tracking, consent tested | ✅ (tests 13–17 + production lead) |
| Mobile, browser, keyboard, contrast, performance, broken links tested | 🟡 Chromium automated complete; Safari/Edge/Firefox manual pass outstanding |
| SEO metadata, sitemap, robots, analytics, social previews checked | 🟡 analytics/Search Console pending founder decision |
| Verified company details and approved privacy/cookie/terms/accessibility pages | ✅ pages approved; registered particulars published in the footer, privacy, cookie and terms notices (company no. 13465555, incorporated 18 June 2021, registered office in Wellingborough) |
| HTTPS, access controls, backups, email authentication, ownership verified | ✅ |
| No public prices, payment processing, testimonials, customer logos, certification claims | ✅ (tests 8, 23) |
| Costs/maintenance agreed; founder written launch approval obtained | 🟡 approval gate outstanding |

## Outstanding decisions (founder)

1. **Flip `NEXT_PUBLIC_ALLOW_INDEXING=true`** + Search Console submission — gated on written launch approval.
2. **Cal booking URL** (`NEXT_PUBLIC_CAL_BOOKING_URL`) for the discovery-call page.
3. **Analytics provider** — cookie banner currently and honestly reports that no optional technology is loaded.
4. **"Subscribe to Insights"** — implement a newsletter flow or drop the brief requirement.
5. **LinkedIn company URL** — add to footer Connect when it exists.
6. **ICO registration and official contact email** — registered particulars are now published in the legal notices. No ICO registration for DXPRESS LIMITED was found in public search (checked 7 December 2026); the register itself blocks automated checks, so verify manually at ico.org.uk and complete registration if required. Confirm the `hello@dxpressintelligence.com` mailbox exists before publishing it as the official contact address.
7. **Manual browser pass** (Safari, Edge, Firefox) and optional `www` redirect.
8. **Keyword research and article regulatory review** (brief requires external validation).
9. **CMS expectation** — confirm that founder content edits happen through the repository for Phase One.
10. **Company SIC codes** — review the codes registered at Companies House so they reflect the new software and technology activities.
