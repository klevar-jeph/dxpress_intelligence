# Milestone 2 — Design Prototype Review

**Status:** Ready for founder visual approval  
**Date:** 30 November 2026  
**Scope:** Design system, responsive navigation, homepage, one representative solution page and product showcase

## Review routes

1. `/` — desktop and mobile homepage.
2. `/solutions/workforce-compliance` — representative Workforce Compliance Intelligence page.
3. Product showcase tabs on the homepage: Executive intelligence, Risk forecasting, Operational impact and Financial exposure.

Generated screenshots are available in `artifacts/` after running `npm.cmd run test:e2e`.

## Implemented design system

- Founder-supplied Deep Midnight Navy, Emerald Teal, Pure White, Cool Platinum Grey and Slate Grey palette.
- Manrope headings and Inter body text, automatically self-hosted by Next.js.
- Responsive shell, fluid typography, spacing, radii, borders and restrained shadows.
- Primary/secondary/navy/outline buttons, badges, section headings, breadcrumbs and footer.
- Original typographic brand lockup and signal mark for review.
- Custom product illustrations and diagrams; no third-party brand assets or stock imagery.
- Desktop disclosure navigation and mobile dialog navigation with expandable groups and managed focus.
- Progressive GSAP masked section headings, directional reveals, clip/scale entrances and staggered supporting copy.
- Coordinated scroll narratives for connected records, risk dependencies, seven-stage intelligence, integrations and the solution evidence workflow.
- Layered parallax on selected illustrations and subtle section-transition lines; CSS interface transitions.
- Reduced-motion and no-JavaScript readable states. See [Animation review](animation-review.md).

## Accessibility decision: teal buttons

White on the supplied Emerald Teal is **3.74:1**, below AA for normal text. Primary buttons therefore use `#071827` text on `#0D9488`, which is **4.80:1**. Darker teal is also available for accessible white-text treatments.

Small dashboard text that initially failed contrast testing was darkened. No accessibility violation was suppressed or excluded.

## Content and claims

- Approved homepage and Workforce Compliance copy comes from Phase One Brief v2.1.
- Product interfaces consistently identify conceptual presentation and fictional information.
- Financial values are explicitly scenario estimates, not confirmed expenditure or savings.
- Integration architecture does not imply confirmed partners or supported integrations.
- Proposed-capability and production-validation limitations are visible.
- No prices, checkout, customer login, testimonials, customer logos or certification claims appear.

## Intentional prototype boundaries

- Only implemented routes and meaningful homepage anchors are exposed; future pages are not linked prematurely.
- The discovery section describes the 30-minute conversation but does not pretend to schedule it. Approved-provider booking is Milestone 4 work.
- Sanity, forms, CRM, email, cookie controls and production analytics are not part of this visual milestone.
- Metadata remains `noindex, nofollow` to prevent accidental prototype indexing.
- The broader `DXPRESS INTELLIGENCE.docx` document remains unavailable locally; Phase One Brief v2.1 is the implemented source of truth.

## Verification evidence

- `npm.cmd run typecheck` — passed.
- `npm.cmd run lint` — passed.
- `npm.cmd run build` — passed; homepage, solution page and not-found route statically generated.
- `npm.cmd run test:e2e` — **6 tests passed**, covering browser journeys and axe checks, including desktop, mobile, 320px reflow, no-JavaScript content and narrative-timeline completion.
- Animated scenes complete without captured browser runtime errors.
- Keyboard disclosure, tab navigation and mobile Escape/focus restoration are tested.

Automated axe testing does not replace manual screen-reader, Safari or real-device assessment; those remain later acceptance activities.

## Updated motion recordings

- [Desktop experience — MP4](../artifacts/dxpress-desktop.mp4)
- [Mobile experience — MP4](../artifacts/dxpress-mobile.mp4)
- [Animation implementation review](animation-review.md)

## Founder approval requested

Review and approve or amend:

1. Overall **Operational Clarity** visual direction.
2. Brand mark and typographic lockup.
3. Homepage hierarchy, typography, spacing and product storytelling.
4. Desktop and mobile navigation.
5. Product showcase and fictional-data presentation.
6. Representative Workforce Compliance solution template.
7. Motion intensity and responsive behaviour.

After written approval, Milestone 3 can apply the system to Platform, Solutions and the remaining solution pages, Industries, Domiciliary Care, About, Integrations, Trust & Security and Partnerships.
