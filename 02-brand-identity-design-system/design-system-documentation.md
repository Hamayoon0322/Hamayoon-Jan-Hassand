# DIGITAL SIGNATURE — Phase 02 Design System Documentation

**Version:** 0.1 working draft  
**Date:** 1 December 2026  
**Status:** Phase 02 visual system is a documented draft. The owner subsequently approved the D package for Phase 03 on 1 December 2026; this does not retroactively approve every component detail or turn the static specimens into production code.  
**No Phase 00 files were deleted or overwritten.** No production website, homepage, backend, database, dashboard page or advanced GSAP/Three.js experience has been built.

## 1. Phase 00 / Phase 01 review and decision gate

Phase 00 confirms the project owner, project scope, reusable-component inventory, semantic token intent and responsive foundation. Its original tokens and component styles remain provisional and preserved. Phase 01 created four distinct directions, four palettes and four font systems. At the time the Phase 02 boards were made, the Phase 01 recommendation was pending; the owner later approved a defined subset of that recommendation for Phase 03 on 1 December 2026.

**Approved for Phase 03:** D / Hybrid Digital Signature, Palette D, Typography B, full-name primary wordmark, HJH secondary monogram, light reading theme and SVG-first Signature Lattice. The owner permits refinements for genuine usability, consistency or technical issues.

The selection does not approve every Phase 02 component detail, all typography glyph coverage, a portrait or project evidence, or production implementation. This remains a visual/documentation system, not a production-ready front-end codebase.

## 2. Working decision register: ten creative-direction items

| Requested decision | Phase 01 record | Phase 02 working treatment | Approval state |
|---|---|---|---|
| 1. Selected creative concept | D / Hybrid Digital Signature, approved by owner for Phase 03. | Editorial clarity plus one bounded original spatial signature. | **Approved foundation**; page composition remains refinable. |
| 2. Brand personality | Direction attributes documented in Phase 01/02. | Intelligent, precise, creative, curious, grounded, progressive, professional and adaptable. | Working design attributes; copy/voice remains owner-reviewable. |
| 3. Color palette | Palette D / Mineral Signature selected by owner for Phase 03. | Warm paper, deep ink, mineral green; lime dark-stage only; one light reading theme. | **Selected**; context-specific focus/contrast checks continue. |
| 4. Typography | System B selected by owner for Phase 03. | Instrument Serif / Manrope / IBM Plex Mono. | **Selected**; exact license/glyph coverage and final scale require checks. |
| 5. Image/photography strategy | Authentic owner portrait optional; original art and evidence-led imagery. | No owner photo fabricated. AREA uses labeled concept artwork until verified. | Ethical constraints retained; actual assets pending. |
| 6. Signature visual | Signature Lattice approved as SVG-first foundation. | Static drawing baseline; no WebGL or model built. | **Approved foundation**; geometry/motion can refine within the concept. |
| 7. Layout philosophy | Swiss Editorial Futurism structural backbone. | 12/8/4 conceptual grid; asymmetric split and readable measure; stack in source order. | Selected structure; exact layout can adapt to page content. |
| 8. Background and surfaces | Palette D light reading surface and contained dark stage. | One primary light theme; near-forest stage is local, not a global dark mode. | **Light reading theme selected**; no global theme switch. |
| 9. Effects and textures | Original geometry, restrained light, no random stock or generic sci-fi imagery. | Fine rules, light grid motifs, bounded forest-to-lime artwork; no noisy texture. | Directional guardrails selected; specific details and asset rights remain. |
| 10. Interaction philosophy | Purposeful, progressive motion with reduced-motion/fallback behavior. | Static first, touch/focus equivalence, restrained transitions. | Principles retained; timings are design targets, not fixed production values. |

## 3. Brand identity direction

### Brand idea

**A personal engineering identity where considered structure makes room for exploration.** The full name remains primary, the typography brings human character, and original lattice artwork supplies an authored signal without pretending to be a company logo or an AI result.

### Proposed personality

- **Intelligent:** clear hierarchy, evidence-led project writing, legible technical metadata.
- **Precise:** consistent alignment, thoughtful measurements, authored line geometry.
- **Creative:** unusual yet controlled compositions and an original signature visual.
- **Curious:** visible research, experiments and honest “in development” status.
- **Grounded:** warm neutral surfaces, human-scale language and emerging-student positioning.
- **Progressive:** spatial detail only as an optional enhancement with static fallback.
- **Professional:** readable documentation, understated controls and reliable behavior.
- **Adaptable:** no overcomplicated logo or fixed title/skill claims that will age poorly.

### Proposed identity hierarchy

1. **Primary wordmark:** full name `HAMAYOON JAN HASSAND` set in Manrope 650–700, sentence/title-case alternative in Instrument Serif for editorial moments.
2. **Secondary signature:** `HJH` monogram in a simple line frame; use only when the full name remains nearby or context is familiar.
3. **Navigation:** full name first, compact but readable; route labels remain visible on desktop and available via an accessible mobile disclosure.
4. **Project/case study:** owner name is a small author line; project title and true stage dominate.
5. **Contact/footer:** full name repeated; verified contact destinations only.
6. **Résumé:** full spelled-out name as text; no ornamental mark substituting for it.
7. **Social sharing:** a typographic identity graphic can use the full name and short owner-approved statement; no fake project statistics.
8. **Favicon:** small HJH vector is only a study; test at 16/32/48 px. If legibility fails, use a single H or initials in a plain tile.

The identity board shows alternative lockups and contexts; none is a final logo.

## 4. Color system

The detailed visual token board is [`color-system.html`](color-system.html); JSON source is [`tokens/design-tokens.json`](tokens/design-tokens.json) and CSS mapping is [`tokens/tokens.css`](tokens/tokens.css).

### Core semantic roles

- Canvas: `#E9E6DE`; alternate canvas: `#E3E0D6`.
- Surface: `#F4F1E8`; raised/inset neutral: `#DCDAD1`.
- Primary ink: `#1D2420`; secondary: `#46514B`; muted: `#5D665F`.
- Primary accent: mineral `#415F52`; hover `#334B40`; active `#263B31`.
- Secondary accent: lime `#CDE96D`, graphic-only on dark stage or with dark ink.
- Quiet border: `#C1C0B8` for decorative division only; control boundary `#757D76`.
- Divider: `#D2D0C7`; focus ring: `#1D2420`, 3 px with 3 px offset.
- Status roles: success `#24543A` / `#E6F1E8`; warning `#775000` / `#FFF2D1`; error `#9E3029` / `#FCE9E7`; info `#315B60` / `#E8F1EF`.
- Selected state: `#294A38` / `#E1E8E0`; disabled: `#5D665F` / `#DCDAD1`.

### Theme strategy

Single primary light reading theme because Phase 01’s Palette D pairs editorial content with a contained dark visual stage, not a complete dark-theme system. A global dark theme or switcher is not part of this proposal; it requires a separate semantic mapping and component audit if requested.

### Gradients

Defined in the tokens file: signature 135° mineral→moss→lime for art only; forest-to-stone for one diagram/cover; radial stage atmosphere for the signature visual; solid-lime highlight only against dark ink; bottom-up image overlay for a verified image crop. No gradient carries essential text without a separate contrast test.

### Contrast spot checks

The board reports exact spot checks including primary ink/canvas 12.70:1, secondary/canvas 6.63:1, muted/canvas 4.77:1, mineral/canvas 5.64:1, white/mineral 7.04:1, dark-stage text/stage 14.03:1, and the deliberately prohibited lime/paper pair 1.09:1. This is a named-pair calculation, not component-level WCAG certification.

## 5. Typography system

The [`typography-system.html`](typography-system.html) board demonstrates System B. The full role table defines desktop/tablet/mobile target sizes, line-height, tracking, measure and behavior.

- **Display:** Instrument Serif 400; short editorial headings, not long body copy.
- **Hero:** Instrument Serif 400, large but natural wrapping; full role/context stays in normal content flow.
- **H1–H4:** Manrope 650–700 with responsive steps and semantic heading order.
- **Body:** Manrope 400; 16 px / 1.65 default; lead 17–18 px; max measure 58–72ch.
- **Small body:** 14 px / 1.55 for secondary information only.
- **Caption:** 12 px; metadata and eyebrow also 12/11 px Plex Mono; do not use tiny terminal labels.
- **Controls/navigation:** Manrope or Plex Mono 12–13 px with 44 px target sizing.

Font samples in Phase 01 include family OFL texts but are Latin subset files. Check exact licensing conditions, full weights, web-hosting setup, file budget, font fallback and Persian/Dari/Arabic coverage before release. The combination remains a candidate, not a selection.

## 6. Grid, breakpoints and spacing

See [`layout-system.html`](layout-system.html).

- Content max 1440 px; reading width 68ch; structured wide width 88ch.
- 12 columns desktop/laptop, 8 tablet, 4 mobile.
- Breakpoints: 480, 768, 1024, 1280, 1600 px. Outer margins: 16/20/28/36/48 px; gutters: 16/20/24/28/32/40 px respectively. Above 1600 px, center the content and expand only full-bleed visual areas.
- Spacing tokens: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px.
- Buttons: 12–16 px horizontal padding; minimum 44 px height/target. Form inputs: 48 px high. Standard cards: 16–20 px inset; featured: 24–32 px. Major sections: 48–128 px by role.
- Asymmetry (7/5, 8/4, 5/7 spans) is permitted when readable; page and content containers are not forced into identical centered layouts.

These values refine Phase 00’s replaceable provisional grid but do not modify the original Phase 00 JSON/CSS or component sheet.

## 7. Component library

- [`component-gallery.html`](component-gallery.html) is the visual specimen board for navigation, wordmark, buttons/states, typography, layout, project/story cards, form feedback, disclosures and footer.
- [`component-catalog.md`](component-catalog.md) documents the requested families and component contracts: purpose, anatomy, variants, dimensions, type, color, spacing, surfaces, states, responsive behavior and usage constraints. Shared style profiles prevent duplicate documentation.
- Phase 00 component inventory remains intact. The Phase 02 catalog maps onto it and identifies additions such as `ProjectEvidenceFigure`, project stage/status treatment and `SignatureVisualStage` with fallback.
- Experimental: theme switch, command palette, magnetic button, floating action, WebGL scene, animated page transition. None is in the default component system.
- Not implemented as production code: no app components, no router, no functional backend/form submission, no admin dashboard page. Static specimens may show control states; they are documentation examples only.

## 8. Surface, card and media language

Cards have purposeful roles rather than one radius/shadow template: editorial list rows, image-led projects, featured project composition, technical panels and contained spatial preview. Quiet paper surfaces use no heavy shadow; elevated depth is reserved for actual overlay hierarchy. Use `image-media-guidelines.md` for ratios, cropping, alt/captions, loading, rights, fallbacks and stage limits.

AREA imagery must be actual, owner-verified evidence or labeled conceptual diagrams. There is no authentic portrait or final project capture in this workspace; the portfolio must not fabricate either.

## 9. Iconography and graphic language

The [`iconography-graphics.html`](iconography-graphics.html) board proposes one original SVG line family: 24 px viewBox, 1.75 px strokes, round caps/joins, common 16/20/24/32 px glyph sizes and 44 px control targets. Graphic vocabulary: thin editorial rules, small section indices, restrained grid lines, mineral geometry and a controlled lime accent on dark stage. Icons are paired with labels when meaning is not universal. No third-party pack or social logo set has been chosen.

## 10. Motion and accessibility

See [`interaction-state-library.html`](interaction-state-library.html) and [`accessibility-motion.md`](accessibility-motion.md).

- Timing 0/120/200/320/520 ms; easing roles defined in tokens.
- Reduced motion removes parallax, scroll-linked transforms and auto-assembly; static SVG remains.
- Focus is visible and high contrast; forms use persistent labels; hit targets aim at 44 px; status always includes text.
- Contrast spot checks pass for named pairs, but no final accessibility audit has run.
- Mobile behavior is specified, but no user testing or assistive-technology validation has been completed.

## 11. Future dashboard boundary

The same semantic tokens and components could support a future administration dashboard, but its workflow, information architecture, data density, permissions, security and interaction requirements are not defined here. No dashboard screen, backend or database was created. Treat it as a separate design brief, not a side effect of this personal-portfolio design system.

## 12. Quality evaluation (honest draft score)

The requested weights total 100%. This is a desk-review score for the **documentation and visual proposal**, not a user test, implementation review or accessibility certification.

| Criterion | Weight | Draft score | Rationale |
|---|---:|---:|---|
| Consistency with approved creative direction | 20% | 14/20 | The selected D foundation is now approved; component details still need the Phase 03 review. |
| Visual quality and craftsmanship | 20% | 16/20 | Custom boards and visual examples exist; final mark/assets remain unapproved. |
| Component reusability | 15% | 13/15 | Shared token profiles and comprehensive contract inventory; no tested production components. |
| Typography and color quality | 15% | 12/15 | Detailed scales and ratios; exact font coverage, final preference and full state tests remain. |
| Responsive behavior | 10% | 8/10 | Breakpoint behavior specified and responsive boards; actual device testing remains. |
| Accessibility | 10% | 7/10 | Contrast, keyboard, focus and motion rules documented; no implementation or AT audit. |
| Documentation and organization | 5% | 5/5 | Ten required deliverable areas indexed, with explicit status boundaries. |
| Implementation feasibility | 5% | 4/5 | Progressive enhancement and device constraints considered; no performance measurement. |
| **Total** | **100%** | **79/100** | Provisional design-system draft, not finished production system. |

## 13. Completeness and next approval gate

**Phase 02 visual/documentation draft:** produced and amended by the owner’s Phase 03 foundation selection.  
**Approved foundation:** D / Palette D / Typography B / full-name wordmark / HJH / light theme / SVG-first Signature Lattice, approved for Phase 03.  
**Unfinished:** final component behavior, real assets/content, full glyph/licensing checks and implementation validation.  
**Production-ready code:** intentionally not produced under the “no production development” rule.

Phase 03 page designs now use the approved foundation. The next owner gate is review/approval of the complete page set before Phase 04; asset/font checks and accessibility/device testing remain necessary later.
