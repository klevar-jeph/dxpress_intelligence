# DXPRESS Intelligence — Phase One Website

Premium corporate website for **DXPRESS Intelligence**, a technology initiative under **DXPRESS LIMITED**.

**Current status:** Milestone 2 design prototype, ready for founder visual review. The full route inventory must not be duplicated until that review is approved.

## Current routes

Milestone 3 core website:

- `/` — homepage
- `/platform` — proposed platform and thirteen-module architecture
- `/solutions` — solutions overview
- `/solutions/workforce-compliance`
- `/solutions/predictive-risk`
- `/solutions/operational-intelligence`
- `/solutions/financial-intelligence`
- `/solutions/digital-credentials`
- `/solutions/employee-evidence`
- `/solutions/inspection-readiness`
- `/solutions/preventive-actions`
- `/industries`
- `/industries/domiciliary-care`
- `/about`
- `/integrations`
- `/trust-security`
- `/partnerships`

Global custom not-found page is also implemented. Resources, conversion forms, booking, legal pages, CMS integration and production indexing remain later-milestone work.

## Stack

- Next.js 16 App Router and React 19 Server Components
- TypeScript strict mode
- Tailwind CSS 4 with CSS design tokens
- GSAP + ScrollTrigger, progressively enhanced and reduced-motion aware
- Playwright + axe-core browser/accessibility testing

## Local development

Node.js 24 and npm 11 are used on the current Windows host.

```sh
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Verification

```sh
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run test:e2e
```

The browser tests cover desktop/mobile layouts, 320px reflow, no-JavaScript content, keyboard navigation, mobile focus restoration, product tabs, narrative-timeline completion, animated scenes and automated WCAG 2.2 AA-oriented axe checks. Screenshots are generated in `artifacts/`.

To refresh the production-mode desktop/mobile WebM recordings, build and start the site on port 3001, then run:

```sh
npm.cmd run record:experience
```

The current MP4 copies are linked from `docs/animation-review.md`.

Playwright browsers are project-local. On Command Prompt, the first-time browser install is:

```sh
set PLAYWRIGHT_BROWSERS_PATH=0&& npx.cmd playwright install chromium
```

## Brand and content

- Deep Midnight Navy `#0B1F33`
- Emerald Teal `#0D9488`
- Pure White `#FFFFFF`
- Cool Platinum Grey `#F1F5F9`
- Slate Grey `#334155`
- Manrope headings and Inter body text, self-hosted through Next.js font optimisation

Primary teal buttons use dark navy text for AA contrast. All product interfaces are labelled conceptual/fictional. There is no pricing, checkout, login, fake booking or live-SaaS claim.

## Sources and governance

- Phase One Brief v2.1: `reference/DXPRESS_Intelligence_Phase_One_Website_Brief_for_Jeph.docx`
- Approved architecture: `DEVELOPMENT-PROPOSAL.md`
- Agent conventions and content rules: `AGENTS.md`
- Milestone review: `docs/milestone-2-review.md`
- Milestone 3 review: `docs/milestone-3-review.md`
- Animation review and recordings: `docs/animation-review.md`

The prototype is intentionally **`noindex, nofollow`**. Production metadata, indexing, legal approval, CMS integration, forms, CRM, email, booking and deployment remain later-milestone work.
