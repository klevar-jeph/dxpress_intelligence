# DXPRESS Intelligence — Agent Guide

## Project status

Greenfield Phase One corporate website, **live at https://dxpressintelligence.com** (Cloudflare Workers via a plain zone route `dxpressintelligence.com/*`; custom-domain attach is unavailable because the apex has externally-managed Hostinger records). Milestones 2–6 are implemented and verified: motion, Platform/Solutions/Industries/About/Trust/Partnerships, resource centre (Insights/FAQ), conversion routes and enquiry pipeline, founder-approved legal pages, cookie consent, sitemap/robots/canonical SEO, and handover documentation in `docs/milestone-6-handover.md`; the brief-vs-delivered matrix is `docs/phase-one-requirements-cross-reference.md`. Branding uses the founder-supplied logo and favicon; the OG/Twitter card image is a homepage screenshot. Verification evidence: Playwright 30/30 via `npm.cmd run test:e2e`, production Turnstile end-to-end (fresh token accepted once, replay rejected 400), HubSpot lead storage and Resend confirmations working — Resend rejects `example.com` test recipients, so use real addresses when testing email. Indexing remains disabled (`NEXT_PUBLIC_ALLOW_INDEXING` unset → `noindex` + robots disallow-all) until founder launch approval; remaining founder decisions are listed at the end of the cross-reference. Never grep `.open-next/cloudflare/next-env.mjs` without filtering — it contains all baked secrets on a single line. Do not flip indexing or expand scope without founder approval.

## Sources of truth

1. `reference/DXPRESS_Intelligence_Phase_One_Website_Brief_for_Jeph.docx` (v2.1, 27 November 2026) is the primary content and publication specification.
2. The user's supplied palette on 30 November 2026 supersedes the older colours in that document.
3. `DEVELOPMENT-PROPOSAL.md` records the approved architecture and delivery gates.
4. https://iridescent-banoffee-3a7b2b.netlify.app/ is a fictional product demonstrator, not a production service.

## Approved design tokens

- Deep Midnight Navy `#0B1F33`: hero, navigation and footer.
- Emerald Teal `#0D9488`: buttons, icons and visual accents.
- Pure White `#FFFFFF`: primary content surfaces.
- Cool Platinum Grey `#F1F5F9`: secondary sections.
- Slate Grey `#334155`: body text.
- Manrope headings and Inter body copy.
- Direction: Operational Clarity — spacious, editorial, precise, illustration-led and enterprise-focused.

White on Emerald Teal is only 3.74:1. Primary brand-teal buttons use `#071827` text (4.80:1) or a darker teal background when white text is needed. Preserve WCAG 2.2 AA contrast.

## Commands

Use `npm.cmd` on this Windows host because PowerShell script execution is disabled.

- Install: `npm.cmd install`
- Develop: `npm.cmd run dev`
- Build: `npm.cmd run build`
- Lint: `npm.cmd run lint`
- Typecheck: `npm.cmd run typecheck`
- Browser tests: `npm.cmd run test:e2e`

## Engineering conventions

- Next.js App Router, React Server Components by default, TypeScript strict mode and Tailwind CSS.
- Client Components only for navigation, motion and genuine interaction.
- GSAP + ScrollTrigger for complex scenes; CSS for simple interaction. No smooth-scroll or second animation library.
- Content must remain accessible without animation and under `prefers-reduced-motion`.
- Keep product illustrations in reusable components with visible fictional/concept labels.
- Do not add placeholder links, fake submissions, fake bookings or unsupported product claims.
- Do not expose secrets or store enquiry information in frontend code.

## Non-negotiable content rules

No public pricing, checkout, customer login, invented testimonials/logos, certifications, guaranteed compliance, official CQC ratings or claims that the production SaaS is available. Financial figures are fictional scenarios, never verified savings. Do not collect sensitive workforce, patient, DBS or identity documents. DBS certificates do not have a universal statutory expiry date. Founder/legal approval is required before production publication.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
