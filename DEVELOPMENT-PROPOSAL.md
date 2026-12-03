# DXPRESS Intelligence — Phase One Website
## Milestone 1: Provisional Development Proposal

**Status:** Architecture approved; Milestone 2 approved; Milestone 3 core website implemented and verified  
**Audit date:** 30 November 2026  
**Design update:** Founder-supplied brand palette applied on 30 November 2026  
**Brand:** DXPRESS Intelligence, a technology initiative under DXPRESS LIMITED  
**Tagline:** Predict. Prevent. Protect.

> This proposal is based on the supplied master development instructions, Phase One Website Brief v2.1 (27 November 2026), the accessible product demonstrator and the referenced public websites. Phase One Brief v2.1 has now been reviewed and is the primary source of truth for website copy and publication requirements. The broader `DXPRESS INTELLIGENCE.docx` vision document has not been supplied locally; any later conflicts will be resolved in favour of the Phase One brief.

---

## 1. Executive recommendation

Build a premium, editorial enterprise website around a design direction called **Operational Clarity**: calm midnight-navy foundations, precise teal signals, generous cloud-white space, confident Manrope typography and custom responsive product illustrations. The visual story should move from fragmented workforce records to connected intelligence, operational consequences and accountable preventive action.

Use a greenfield **Next.js App Router + React + TypeScript + Tailwind CSS** application, with mostly server-rendered/static pages, focused client-side interactive components, **Sanity** for structured content, and **GSAP + ScrollTrigger** loaded only where meaningful motion is required. Use one reusable enquiry system with real server-side CRM submission, transactional email, spam protection and rate limiting. Keep booking behind a provider adapter and use the booking provider's own confirmation as the source of truth.

The complete inventory is **35 public-facing routes**, not 35 independently designed pages. Shared templates, structured CMS content and a small set of distinctive visual compositions will keep the site maintainable.

**Estimated effort:** high complexity; approximately **48–67 engineering days**, or **10–14 elapsed weeks** with timely content, account access and founder reviews. This is indicative until both source documents are reviewed.

No SaaS application, customer login, checkout, payment flow, subscription pricing, production integration or unsupported capability claim is included.

---

## 2. Audit findings

### 2.1 Existing workspace

- The working directory is empty: no application source, package manifest, lockfile, assets, README or `AGENTS.md` exists.
- The directory is not currently a Git repository.
- There is no existing architecture to preserve or migrate.
- Neither `DXPRESS_Intelligence_Phase_One_Website_Brief_for_Jeph.docx` nor `DXPRESS INTELLIGENCE.docx` is available locally.
- No domain, hosting account, CMS project, CRM, sender domain, calendar or approved legal/company details have been supplied.

**Consequence:** a greenfield architecture is justified. No dependencies should be installed until this proposal is approved. GitHub should be initialised only with explicit owner/account details and authorisation.

### 2.2 Demonstrator review

Reviewed: <https://iridescent-banoffee-3a7b2b.netlify.app/>

The demonstrator establishes the following useful product context:

- 13 proposed modules:
  1. Executive dashboard
  2. Workforce register
  3. Risk intelligence
  4. Operational impact
  5. Financial exposure
  6. Action centre
  7. Digital passports
  8. Training portal
  9. Inspection readiness
  10. Integration hub
  11. Management assistant
  12. Subscription & settings / customer administration
  13. Audit history
- 30/60/90-day requirement forecasting and priority-risk presentation.
- Links between requirements, workers, locations, assignments and operational disruption.
- Financial scenario modelling using exposed assignments, assumed cover cost and mitigation.
- Employee/manager evidence workflows, fictional credential references and verification states.
- Internal evidence mapping around Regulations 17, 18 and 19, with an explicit warning that this is not an exhaustive CQC checklist or rating prediction.
- Simulated system synchronisation and CSV validation/import.
- Rules-based management briefings rather than autonomous regulatory decisions.
- Owners, notes, status changes, evidence packs and an activity history.

The demonstrator's navy/teal identity and product terminology should inform the website. Its application layout should not become the corporate website layout. New website visuals should be responsive HTML/CSS/SVG compositions, not copied screens.

**Explicit exclusions:** demonstrator subscription tiers and prices, package recommendations, billing language, local browser data persistence and simulated integrations must not be represented as Phase One website functionality. Any illustrative financial figures remain fictional scenarios, never savings or confirmed losses.

### 2.3 Reference-site takeaways

The references were reviewed for patterns only; no proprietary assets, copy or branding will be reused.

- **Vanta:** clear product/solution/resource separation, strong product-led proof sections and structured mega-menu navigation.
- **Credentially:** effective manual-versus-connected workflow explanations, role-oriented compliance storytelling and document/evidence visualisation.
- **Rippling:** persuasive shared-data-foundation narrative and consistent links between platform capabilities and business outcomes.
- **SafetyCulture:** frontline operational outcomes and task/action workflows. During this audit the supplied URL returned current Mitti-branded operations content.
- **Stripe:** layered technical hero compositions, excellent typographic rhythm, data visualisation and progressive disclosure of complex capabilities.
- **Workday:** enterprise trust, governance, auditability and platform-level navigation.

DXPRESS should differentiate itself through the specific chain **workforce signal → operational consequence → financial scenario → preventive action → management assurance**, rather than generic compliance-dashboard imagery.

---

## 3. Requirements and scope boundaries

### Included

- Corporate marketing website and all 35 routes listed below.
- Responsive design system, navigation, mega menus and mobile disclosure navigation.
- Structured CMS editing and authenticated draft preview.
- Six source-derived launch articles, search/filter/pagination and related content.
- Reusable accessible enquiry forms with real lead persistence and emails.
- Modular 30-minute discovery-call booking.
- Product-concept illustrations using controlled fictional data.
- Technical SEO, structured data, consent controls and privacy-conscious analytics.
- WCAG 2.2 AA-oriented engineering and testing.
- Performance, browser, security and handover work.

### Excluded

- Production workforce-management functionality or customer dashboards.
- Authentication, subscriptions, payments, checkout and public pricing.
- Real HR/LMS/rostering/care/finance integrations.
- Guaranteed compliance, regulatory ratings, certifications or predicted CQC outcomes.
- Invented customers, testimonials, metrics, partners or company registration details.
- Collection of employee records, DBS documents, patient information, identity documents or other sensitive workforce records.

---

## 4. Design direction — Operational Clarity

### 4.1 Visual principles

1. **Clarity before decoration:** large editorial headlines, short reading measures and deliberate whitespace.
2. **Signals, not clutter:** teal is used for active states, connections and preventive action; amber/red are reserved for fictional risk semantics and accessible status combinations.
3. **Evidence-led visuals:** layered timelines, dependency maps, risk horizons, action queues and evidence trails instead of stock dashboard screenshots.
4. **Quiet enterprise confidence:** precise rules, subtle borders, restrained radii and shallow shadows. No glassmorphism-heavy treatment or gratuitous gradients.
5. **Distinctive composition:** alternating editorial splits, full-width intelligence sequences and carefully composed product frames; avoid turning every section into a card grid.
6. **Honest presentation:** every product mockup carries a visible “Interactive product concept” or “Conceptual interface — fictional data” label where appropriate.

### 4.2 Core tokens

- Deep Midnight Navy: `#0B1F33` — hero surfaces, navigation/footer and high-emphasis text on light surfaces.
- Emerald Teal: `#0D9488` — primary action and intelligence signals; use accessible foreground combinations and darker teal for small white text where required.
- Pure White: `#FFFFFF` — main content and clean layouts.
- Cool Platinum Grey: `#F1F5F9` — secondary sections and backgrounds.
- Slate Grey: `#334155` — body copy and supporting content.
- Extended neutrals and semantic colours will be derived as named tokens and contrast-tested, not selected ad hoc.
- Manrope variable for headings; Inter variable for body/UI. Load through the framework font optimiser with sensible fallbacks and no runtime third-party font request.
- Responsive fluid type, an 8px-based spacing system with selected 4px refinements, consistent content widths and restrained border radii.
- Custom line-based SVG diagrams; a single consistent outline icon family for utility icons.

### 4.3 Design dependencies requiring approval

- Existing DXPRESS logo files and usage rules, if any; otherwise approval for a typographic DXPRESS Intelligence lockup and simple original signal motif.
- Whether any authentic, appropriately licensed workplace photography is required. The default is illustration-led, with no stock photography dependency.
- Final semantic status palette and chart accessibility treatment.
- Homepage and representative solution-page approval before scaling the design across the remaining routes.

---

## 5. Recommended technology architecture

### 5.1 Stack

| Concern | Recommendation | Reason |
|---|---|---|
| Web framework | Next.js App Router, current stable version pinned at implementation | Server rendering, static generation, metadata, route handlers and strong hosting fit |
| Language/UI | React + TypeScript | Typed reusable components and safer CMS/API contracts |
| Styling | Tailwind CSS + CSS custom-property design tokens | Consistent responsive implementation without a large UI framework |
| Motion | GSAP + ScrollTrigger; native CSS for simple interactions | One animation system for complex scenes, reduced overhead elsewhere |
| CMS | Sanity + next-sanity + Portable Text | Structured content, drafts, preview and editor-friendly schemas |
| Forms | React Hook Form + Zod + resolver | Accessible client UX and shared server validation rules |
| Lead management | HubSpot Free CRM via authenticated server-side Forms API, subject to approval | Actual contact/enquiry records, ownership and follow-up without building an admin system |
| Transactional email | Resend, subject to sender-domain approval | Internal notification and acknowledgement with server-only credentials |
| Spam protection | Cloudflare Turnstile + honeypot/timing checks | Layered bot resistance with accessible verification |
| Rate limiting | Upstash Redis/Ratelimit | Distributed protection for serverless form endpoints |
| Booking | Cal.com standard inline embed behind a custom provider adapter | Real availability and provider-confirmed bookings without a heavy custom booking UI |
| Analytics | Plausible, consent-gated pending legal classification | Lightweight, privacy-conscious measurement |
| Hosting/source | Vercel Pro for commercial production; company-owned GitHub | Previews, HTTPS, server rendering and controlled deployments |
| Testing | TypeScript/ESLint, Vitest, Playwright, axe checks and Lighthouse | Unit, journey, accessibility and performance coverage |

Do not add smooth scrolling, a second animation library, a general-purpose component suite or a database solely to imitate a CRM. Package versions and licences will be recorded at implementation.

### 5.2 Rendering and component model

- Server Components by default; static generation for published marketing/article pages with tag/path revalidation after verified Sanity publish webhooks.
- Authenticated Draft Mode for preview; production queries always use the published perspective.
- Client Components only for navigation disclosures, forms, consent, filtering enhancements, booking and motion scenes.
- Semantic HTML remains complete before JavaScript. Product diagrams and all essential text have non-animated equivalents.
- Shared route-level SEO helper, breadcrumbs, CTA configuration and structured-data builders.
- Central environment validation separates public configuration from server secrets.

### 5.3 Proposed project organisation

```text
app/                    routes, metadata, API endpoints, Studio, sitemap/robots
components/
  layout/               header, footer, breadcrumbs, containers
  navigation/           desktop disclosures, mega menus, mobile navigation
  sections/             heroes, editorial splits, benefits, CTA, related links
  platform/             module map, product frames, intelligence diagram
  solutions/            shared solution template and solution visuals
  insights/             article cards, filters, article body, related articles
  forms/                enquiry fields, states, booking and consent UI
  animations/           motion provider, reveal, masked lines, parallax
  ui/                   buttons, cards, badges, accordion, fields, notices
lib/
  cms/                  Sanity clients, queries, typed results, preview
  seo/                  metadata, canonicals, JSON-LD, sitemap helpers
  validation/           shared enquiry schemas and allowed attribution values
  leads/                CRM adapter and enquiry workflow
  email/                sender adapter and approved templates
  booking/              booking-provider adapter and events
  security/             rate limiting, Turnstile, headers and redacted logging
  analytics/            consent-aware loading and event allowlist
sanity/                 schemas, Studio structure and validation
public/                 original illustrations, icons, social defaults and fonts
tests/                  unit, integration and browser journeys
docs/                   setup, deployment, CMS, testing, costs and recovery
```

This is directional rather than a requirement to create excessive abstraction. Simple pages remain simple.

---

## 6. CMS model and editorial governance

### Core schemas

- `siteSettings`: organisation identity, approved contact/social details, default SEO/social image, CTA labels, navigation/footer references and legal-document version references.
- `homePage` singleton: approved hero and ordered, constrained homepage sections.
- `platformPage` singleton and reusable `module` records for the 13 proposed capabilities.
- `solution`: fixed route key, headline, summary, problem, proposed approach, capabilities, limitations, related solutions, visual key, CTA and SEO.
- `industry`: current/future status, audience, challenges, approach, illustrative example, limitations and SEO.
- `standardPage`: constrained structured sections for About, Integrations, Trust & Security, Partnerships and conversion explanatory content where editor control is useful.
- `article`: title, slug, excerpt, category, body, hero/alt text, author/reviewer, published/updated dates, related articles, SEO and editorial-review status.
- `category`: the five launch categories, description and slug.
- `faqGroup` / `faqItem`: question, answer, order and related links.
- `legalPage`: document type, body, effective date, approval status and required founder/legal-review markers.
- Shared `seo` object: title, description, canonical override only when justified, Open Graph image, noindex and preview notes.

### Editorial controls

- Drafts remain separate from published content; authenticated preview never exposes preview tokens to browser code.
- Separate staging dataset/deployment and production dataset/deployment.
- Production Studio route protected by Sanity authentication and excluded from indexing.
- Required alt text, field-level validation, slug uniqueness and controlled references.
- `editorialReviewRequired`, reviewer and approval fields for regulatory/legal articles. DBS and regulatory content remains unpublished until approved.
- Routine content is CMS-managed; code owns layout and approved visual variants so editors cannot accidentally break accessibility or brand consistency.
- Scheduled dataset exports and asset inventories documented for backup/recovery. No personal enquiry data is stored in Sanity.

---

## 7. Route and page implementation plan

### 7.1 Inventory — 35 routes

| Group | Routes | Implementation approach |
|---|---:|---|
| Home | `/` | Unique composition using shared sections and motion scenes |
| Platform | `/platform` | Module relationship map, product frames and concept disclaimer |
| Solutions | `/solutions` + 8 routes below | Overview plus one validated CMS-driven solution template with distinct visual keys |
| Industries | `/industries`, `/industries/domiciliary-care` | Shared industry structure with explicit current/future status |
| Company | `/about`, `/integrations`, `/trust-security`, `/partnerships`, `/contact` | Editorial templates plus architecture/trust diagrams and enquiry form |
| Conversion | `/request-demo`, `/early-access`, `/discovery-call` | Shared conversion layout, preselected enquiry types and booking adapter |
| Resources | `/insights`, 6 article routes, `/faq` | CMS collections, search/filter/pagination, article template and accessible FAQs |
| Legal | `/privacy`, `/cookies`, `/terms`, `/accessibility` | Shared legal layout, versions, approval markers and table-of-contents support |
| Utility | `/404`, `/maintenance` | Shared utility layout; global `not-found` uses the 404 design; maintenance excluded from indexing |

The eight solution routes are:

1. `/solutions/workforce-compliance` — Workforce compliance with greater clarity.
2. `/solutions/predictive-risk` — Anticipate emerging workforce risks.
3. `/solutions/operational-intelligence` — Protect the continuity of your operations.
4. `/solutions/financial-intelligence` — Understand the potential cost of workforce disruption.
5. `/solutions/digital-credentials` — A clearer view of individual workforce credentials.
6. `/solutions/employee-evidence` — A clearer process for employees and managers.
7. `/solutions/inspection-readiness` — Maintain readiness throughout the year.
8. `/solutions/preventive-actions` — Turn workforce intelligence into accountable action.

Every solution page uses the required narrative sequence: problem → proposed approach → relevant capabilities → visual explanation → limitations → related solutions → conversion CTA. The exact detailed copy must come from Phase One Brief v2.1.

### 7.2 Homepage sequence

1. Approved hero and dual CTA.
2. Workforce/operational challenges.
3. Connected intelligence proposition.
4. Four major business benefits.
5. Product capability showcase.
6. Risks behind the records.
7. Seven-step connected-intelligence sequence.
8. Domiciliary-care focus.
9. Integration approach.
10. Trust and responsible technology.
11. Product concept demonstration.
12. Final discovery-call CTA.

Use varied editorial compositions rather than twelve card sections. The primary conversion is `/discovery-call`; demonstration requests support visitors who need product context first.

### 7.3 Provisional launch article slugs

Final slugs follow the source brief if specified:

- `/insights/why-workforce-compliance-needs-a-forward-looking-approach`
- `/insights/operational-impact-of-workforce-compliance-gaps`
- `/insights/preparing-workforce-evidence-throughout-the-year`
- `/insights/fragmented-workforce-information-management-challenges`
- `/insights/dbs-checks-ongoing-workforce-assurance`
- `/insights/connecting-workforce-risk-to-operating-costs`

Article bodies will not be paraphrased into existence without the source content. The DBS article must explicitly preserve the distinction between certificate issue information, organisational review policy and Update Service status; it must not state or imply a universal DBS certificate expiry.

### 7.4 Reusable component inventory

- Header, scroll-state treatment, desktop disclosures/mega menus, mobile navigation, footer and breadcrumbs.
- Buttons/links, section headings, eyebrow labels, cards, badges/status indicators, notices, concept labels, accordions, pagination and form fields.
- Editorial split, benefit sequence, logo-free trust panel, CTA band, related-content list and legal/prose layouts.
- Product frame, metric tile, 30/60/90 horizon, dependency map, action queue, evidence trail and financial scenario chart.
- Solution template, industry template, article template and resource cards.
- Form loading/error/success/partial-delivery messaging and booking loading/failure states.
- Masked heading, reveal group, subtle parallax layer and connected-line scene.

---

## 8. Motion and interaction strategy

### Hero

- Server-rendered headline and CTAs are visible by default; JavaScript only enhances them.
- Restrained line masks reveal the approved headline, followed by supporting copy and CTAs.
- A layered “risk horizon” illustration combines upcoming requirements, location dependencies and preventive-action signals.
- Background network lines move only a few pixels and never reduce text contrast.

### Connected intelligence scene

Visualise all seven stages as a connected sequence: connect → validate → identify → assess → estimate → assign → monitor. On desktop, controlled ScrollTrigger progress draws connectors and activates nodes. On mobile/reduced motion, the same content is a static ordered list or simple stepper. No pinned reading experience or scroll hijacking.

### Product showcases

- Selectable capability tabs where they improve exploration; all controls have keyboard behaviour and accessible names.
- Small transitions between fictional dashboard views, risk timelines, evidence states and action ownership.
- No continuously running decorative animation. Offscreen scenes pause and GSAP contexts are cleaned up on navigation/unmount.

### Reusable motion rules

- Consistent durations/easings: quick UI transitions, moderate reveals and slower ambient movement.
- Animate `transform` and `opacity`; avoid layout-affecting animation and large blur filters.
- Dynamic import GSAP scenes below the fold; do not ship motion code to legal/utility pages that do not need it.
- `prefers-reduced-motion` removes masks/parallax and shows final states immediately.
- Simplify scenes at mobile breakpoints and disable expensive scroll work on low-capability contexts where practical.
- Navigation, forms, accordions and booking use CSS transitions with reduced-motion overrides.
- Automated and manual checks confirm that content, focus and links work with JavaScript animation unavailable.

---

## 9. Enquiry, CRM and booking data flows

### 9.1 Reusable enquiry form

One configurable component supports Demonstration, Discovery, Early access, Partnership and General enquiry values. Required and optional fields, options and consent follow the master instructions exactly.

**Browser:** accessible labels/instructions → RHF validation → optional marketing checkbox remains unticked → hidden honeypot/timing field → Turnstile token → submit with loading state.

**Server route:** payload-size limit → strict Zod schema and unknown-field rejection → normalisation → Turnstile Siteverify → IP/email rate limits → attribution allowlist → authenticated CRM submission → internal notification → approved acknowledgement → truthful response.

Additional controls:

- Server secrets exist only in encrypted deployment environment variables.
- No file upload or sensitive-record fields. Display a clear warning not to submit employee/patient/identity information.
- Marketing consent is separate from enquiry processing and stored with timestamp/wording version.
- Capture enquiry type, landing/referrer information and allowlisted UTM values only; do not send arbitrary browser data.
- CRM fields include status, owner and follow-up information; the founder approves the pipeline and owner mapping.
- Use idempotency protection to reduce duplicate records from repeated submissions.
- Redact message contents and personal data from application logs.
- Success means the CRM has accepted the lead. If acknowledgement delivery fails after storage, state precisely that the enquiry was received but confirmation email was delayed; never claim all notifications succeeded.
- Provider failure produces an honest retry/error state and an internal operational alert, not a simulated success.

### 9.2 Discovery-call booking

- Default recommendation: a 30-minute Cal.com event connected to the founder's real calendar and meeting provider.
- Use the standard supported embed rather than the deprecated/new-customer-restricted Booker Embed atom.
- Load third-party booking code only after a clear user action; offer an accessible direct booking link as fallback.
- The provider controls availability, confirmation, calendar invitation, rescheduling/cancellation and joining instructions.
- Listen to documented booking success events for analytics/state only after the provider confirms. Never render a self-invented confirmation.
- Keep URL, event slug and provider behaviour in `lib/booking` so another provider can replace it.
- Test mobile, timezone display, unavailable slots, duplicate submission, cancellation/rescheduling and provider outage.

---

## 10. SEO, accessibility, performance and security plan

### SEO

- Source-approved unique title/description and canonical per route; generated metadata with safe fallbacks.
- `sitemap.xml` combines static routes and published CMS articles/content; excludes Studio, API, 404, maintenance, previews and noindex content.
- `robots.txt` references the production sitemap. Staging uses authentication plus noindex headers/robots; no reliance on robots alone for confidentiality.
- Open Graph/Twitter metadata and branded default social artwork; meaningful alt text and descriptive links.
- Organization/WebSite, BreadcrumbList and Article JSON-LD where accurate. FAQ markup only when visible and appropriate. No fake Product offers, ratings or reviews.
- Search Console/Bing ownership steps documented; keyword themes treated as hypotheses requiring search-intent research.

### Accessibility

- WCAG 2.2 AA target, semantic landmarks, one clear H1, logical headings and skip link.
- Disclosure navigation rather than hover-only menus; Escape/focus return, visible focus and no keyboard traps.
- Mobile navigation uses managed focus, inert/background handling and restored trigger focus.
- Form errors are linked with `aria-describedby`, summarised where useful and announced without losing entered values.
- Accordion buttons expose expanded state and controls; charts include text equivalents and do not rely on colour alone.
- Manual keyboard, zoom/reflow, reduced-motion and screen-reader smoke tests supplement axe automation.

### Performance

- Static/server rendering, minimal client islands and per-route motion imports.
- Responsive AVIF/WebP images with fixed dimensions, lazy loading below the fold and prioritised hero assets only.
- Optimised variable fonts and limited font weights; no runtime font-provider dependency.
- No carousel/video/third-party embed autoplay. Booking and analytics load only when required/consented.
- Set explicit targets after the prototype baseline: aim for Lighthouse scores ≥90 in all categories on representative pages and good Core Web Vitals at the 75th percentile after real traffic exists. Lab scores are not represented as field data.

### Security/privacy

- HTTPS/HSTS at the production domain, secure headers and a deliberately tested Content Security Policy compatible with approved providers.
- Server-only API credentials with least-privilege scopes and separate staging/production values.
- Strict validation, body-size limits, rate limiting, bot verification and safe outbound request timeouts.
- Company-owned MFA-enabled accounts, role-based access and joiner/leaver documentation.
- Versioned first-party cookie preferences: Accept optional, Reject optional and Manage categories. Optional scripts remain blocked until the required consent and can be withdrawn through a persistent footer control.
- Maintain a data inventory, processor list, retention rules and cookie/provider register for founder/legal approval.
- Document CMS export/restore, source backup, environment recovery and CRM export responsibilities.

---

## 11. External services and indicative costs

Prices below were checked against official public pages on **30 November 2026**, are in **USD excluding tax** unless stated, and require founder approval before account creation or purchase. They are operating-cost estimates, not DXPRESS subscription pricing.

| Service | Development / lean option | Likely production option and current listed price |
|---|---|---|
| Vercel | Previews can start on free tooling | Pro **$20/month** including one deploying seat and usage credit; extra usage/seats may apply. Hobby is not the recommended commercial plan. |
| Sanity | Free **$0**, up to 20 seats, 2 datasets and published/draft workflow | Free may be sufficient. Growth **$15/seat/month** adds private datasets and more roles. Drafts are not served unauthenticated even on public datasets. |
| HubSpot CRM | Free **$0** | Free foundational tools currently list up to 2 users. Paid upgrades only after workflow/volume review. |
| Resend | Free **$0**, 3,000 emails/month, 100/day | Free may cover launch. Pro starts at **$20/month** for 50,000/month without the daily cap. |
| Cal.com | Individual Free **$0** | Free for one host. Teams **$12/user/month annually or $16 monthly** if shared team scheduling/branding controls are needed. |
| Cloudflare Turnstile | Free **$0** | Free covers normal launch needs; Enterprise is not proposed. |
| Upstash Redis | Free **$0**, currently 500K commands/month | PAYG **$0.20 per 100K commands** plus applicable storage; set a budget if enabled. |
| Plausible | 30-day trial or defer analytics | Starter currently **$9/month** at up to 10K monthly pageviews; traffic/features change cost. |
| Domain/DNS/email mailbox | Use existing company services where possible | Not estimable until current domain and mailbox providers are known. Domain authentication is required for reputable sending. |

### Cost scenarios

- **Development/staging:** potentially **$0/month** using free tiers, with protected previews and no paid procurement.
- **Lean commercial launch:** approximately **$29/month + tax/usage** using Vercel Pro + Plausible Starter, with Sanity, HubSpot, Resend, Cal.com, Turnstile and Upstash on suitable free tiers. Domain/mailbox costs are additional.
- **One-editor growth example:** approximately **$80/month + tax/usage** using Vercel Pro ($20), one Sanity Growth seat ($15), Resend Pro ($20), one monthly Cal.com Teams seat ($16) and Plausible Starter ($9). This is illustrative, not a recommendation to purchase all upgrades.
- **Initial implementation:** 48–67 engineering days. No monetary engineering quote can be responsible until the documents, design approval and external account requirements are confirmed.
- **Optional photography/legal review/accessibility audit:** excluded until separately scoped and approved. Regulatory/legal editorial review is a launch dependency, not an optional claim-checking shortcut.

Official cost references: <https://vercel.com/pricing>, <https://www.sanity.io/pricing>, <https://www.hubspot.com/pricing/crm>, <https://resend.com/pricing>, <https://cal.com/pricing>, <https://developers.cloudflare.com/turnstile/plans>, <https://upstash.com/pricing/redis>, <https://plausible.io/pricing>.

---

## 12. Delivery milestones and acceptance gates

| Milestone | Indicative effort | Deliverables | Exit gate |
|---|---:|---|---|
| 1. Audit & planning | 3–5 days | Both documents reviewed, demonstrator/repository audit, approved architecture and costs | Founder approves proposal and source-content reconciliation |
| 2. Design system & prototype | 8–10 days | Tokens, typography, navigation, UI/motion utilities, desktop/mobile homepage, one solution page, product showcase | Written visual-direction approval before page duplication |
| 3. Core website | 15–20 days | Home, Platform, Solutions + 8, Industries + domiciliary care, About, Integrations, Trust, Partnerships; core CMS | Content/design review and route/component QA |
| 4. Resources & conversion | 10–14 days | Insights, six approved articles, FAQ, forms, CRM, email, Early Access, Demo, Contact and booking | End-to-end provider tests with real test submissions/bookings |
| 5. SEO/security/polish | 8–12 days | Metadata/sitemap/robots, consent, analytics, accessibility, performance, browser/security testing | Acceptance matrix passes; no critical/high unresolved issues |
| 6. Handover/launch | 4–6 days | Documentation, exports, service/cost inventory, known limitations, launch/rollback plan | Founder approves legal content, costs and public launch |

Elapsed time excludes delays waiting for source content, legal review, DNS propagation, account verification or founder approvals. Each milestone includes review time; later discovery of missing content may change the estimate.

---

## 13. Principal risks and dependencies

| Risk/dependency | Impact | Mitigation / decision required |
|---|---|---|
| Both source documents are unavailable | Blocks approved copy, FAQs, six articles, legal drafts, SEO copy and email wording | Upload/place both documents in the workspace; reconcile v2.1 against broader vision before Milestone 2 content work |
| No existing repository or company accounts | Ownership/deployment cannot be assumed | Provide company GitHub/hosting/domain ownership decisions; do not use personal production accounts |
| Legal/company details unfinished | Privacy/cookie/terms cannot be represented as complete | Founder/legal approval; visible draft status outside production until complete |
| Regulatory article accuracy | Risk of harmful DBS/CQC claims | CMS review flags and named editorial approval before publishing |
| Third-party account/API approval | Forms/booking cannot be truthfully completed without real providers | Approve providers, create company-owned accounts, configure least-privilege credentials and test recipients |
| Sender domain/DKIM/SPF/DMARC | Acknowledgements may fail or be filtered | Approve sender address and complete DNS authentication before acceptance testing |
| Booking calendar/timezone/joining details | Booking cannot go live on assumptions | Founder connects calendar, availability, meeting location and notification settings |
| Consent classification for providers | Optional technology may load unlawfully | Maintain provider/cookie register, block until required consent and obtain legal review |
| Animation harms usability/CWV | Premium effect could undermine core goals | Approve motion prototype, progressive enhancement, mobile/reduced-motion fallbacks and measured budgets |
| Scope volume vs. repeated layouts | Inconsistent or rushed pages | Shared schemas/templates, Milestone 2 design gate and no invented filler |
| Safari/real-device coverage | Browser-specific defects may remain | Test real Safari/iOS where available; procure cross-browser service only with approval |
| Cost-tier changes/usage | Recurring costs may increase | Set usage alerts/budgets, review quarterly and re-verify prices before purchase |

---

## 14. Founder decisions required before Milestone 2

1. **Supply both source documents** and confirm Phase One Website Brief v2.1 is the latest authoritative brief.
2. **Approve or amend the “Operational Clarity” design direction**, including illustration-led product storytelling and restrained motion.
3. **Approve the proposed stack and CMS model**, or identify existing providers that must be used instead.
4. **Approve provider evaluation/accounts:** Vercel, Sanity, HubSpot, Resend, Cal.com, Cloudflare Turnstile, Upstash and optionally Plausible. No paid plan is authorised by this proposal.
5. **Set an operating-cost ceiling** and confirm whether the lean launch scenario is acceptable in principle.
6. **Identify the production domain**, approved sender/reply-to addresses, enquiry owner and discovery-call host/calendar provider.
7. **Supply approved brand assets** or authorise creation of an original typographic lockup and signal motif.
8. **Confirm legal/editorial reviewers** and the process for marking incomplete legal and regulatory content as unapproved.
9. **Confirm company GitHub/hosting ownership** before any repository or deployment is created.

### Recommended approval

Proceed to Milestone 2 only after items 1–4 and 7–8 are resolved. Items 5–6 and 9 can be completed in parallel during the prototype, but they block production integration and launch.

---

**Guiding implementation principle:** communicate the intelligence of the proposed product, the trust of an enterprise technology company and the clarity required to convert prospective customers into meaningful conversations — without presenting developing capabilities as a live commercial platform.
