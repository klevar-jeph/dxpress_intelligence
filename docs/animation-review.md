# Milestone 2 — Animation Review and Enhancement

## Why the first implementation felt static

The original controller was safe but too generic and restrained:

- Most content used one container-level `translateY(28px)` and opacity reveal.
- Only hero headlines used line masks; section headings and supporting copy appeared together.
- Card groups shared the same short reveal rather than coordinated section-specific choreography.
- The connected-intelligence scene animated only its connector, not the meaning of each stage.
- Parallax was limited to the hero and one floating product element.
- The Workforce Compliance page used the same generic reveals without a dedicated narrative sequence.
- Section boundaries had no transitional treatment.

The animations passed runtime tests, but their scope and visual contribution were insufficient for the intended premium direction.

## Revised system

### Intersection-triggered content

- Directional fade/slide reveals now move up to 56px on desktop, with simpler 34px movement on small screens.
- Selected illustrations use scale and clipping reveals.
- Paragraphs, badges and CTA groups have coordinated delays rather than arriving with the heading.
- Benefit and content groups use more deliberate stagger timing.
- `will-change` is limited to active work and cleared after one-off reveals.

### Typography

- `SectionHeading` supports explicit `titleLines` for selected major headings.
- Each masked line enters with an independent vertical mask, small rotational correction and power-four easing.
- The hero retains a coordinated headline/copy/CTA/visual sequence.
- The representative solution page now receives masked headings as well as the homepage.

### Scroll-driven storytelling

- **Connection:** separate workforce records enter, the DXPRESS core activates, connectors grow and the connected perspective reveals.
- **Risk records:** workforce signal, operational dependency, cover assessment and preventive action progress in order with a scrubbed progress line.
- **Connected intelligence:** seven proposed stages activate progressively while the connector draws.
- **Integrations:** information sources assemble, the validation core activates and the connected output enters.
- **Solution workflow:** evidence identification, investigation, ownership and verification reveal in sequence with the workflow line.

These timelines communicate existing approved content; they do not add product claims.

### Depth and section transitions

- Selected illustration layers now have independent, restrained parallax speeds.
- Parallax remains disabled below the desktop/tablet breakpoint.
- Major section boundaries include a subtle scroll-progress teal transition line.
- Product panels and the final CTA use coordinated directional/scale entrances.

## Accessibility and performance safeguards

- `prefers-reduced-motion` bypasses GSAP initialisation and leaves all content in its final readable state.
- No JavaScript means no hidden CSS states; all essential content and native anchor links remain usable.
- Mobile retains intersection reveals and narrative sequences but removes parallax and reduces travel distance.
- No smooth-scroll library, scroll hijacking or pinned reading sequence is used.
- One-off reveals clean up animation hints; GSAP contexts revert on route changes.
- Automated accessibility scans still pass, and the narrative test asserts that all story targets reach full opacity.

## Screen recordings

Production-mode recordings include homepage scrolling, product-tab interactions, navigation and the representative solution page:

- `artifacts/dxpress-desktop.mp4` — 1440×1000, approximately 34 seconds.
- `artifacts/dxpress-mobile.mp4` — 390×844, approximately 42 seconds.
- WebM originals are retained alongside the MP4 copies.
- `artifacts/desktop-motion-contact.png` and `artifacts/mobile-motion-contact.png` provide representative frame sheets.

To rerecord, run a production build and server on port 3001, then run `npm.cmd run record:experience`.
