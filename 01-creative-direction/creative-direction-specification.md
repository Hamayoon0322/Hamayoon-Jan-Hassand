# DIGITAL SIGNATURE — Proposed Creative Direction Specification

**Version:** 0.2 / owner-approved Phase 03 foundation  
**Date:** 1 December 2026  
**Status:** **Selected for Phase 03 by owner; page-level execution and final site design remain reviewable**  
**Approved direction:** **Hybrid Digital Signature — Editorial Structure / Spatial Signature**  
**Score:** 87.5/100 in the comparative scorecard; the close runner-up is Swiss Editorial Futurism at 83.5/100.  
**Primary visual concept:** Signature Lattice (prototype recommendation).  
**Fallback:** custom static SVG / Ink-to-Structure or Folded Blueprint.

## 1. One-sentence creative proposition

**An editorially clear personal portfolio, marked by one original computational form that connects engineering structure with creative exploration.**

The portfolio should make Hamayoon’s real identity and emerging direction easy to understand, then let a bespoke visual experience reward deeper attention. It is not an agency website, an AI product brand, a generic dark developer template or a claim of senior expertise.

## 2. Why this direction

The concept comparison gives the hybrid approach the highest current overall score because it balances international professional clarity with a distinctive visual signature. This selection is not simply “take the best parts from every moodboard”:

- Swiss Editorial Futurism supplies the grid, typographic hierarchy, readable content and disciplined metadata.
- Obsidian Spatial contributes one contained dark visual stage, not a site-wide black aesthetic.
- Chromatic Experimentation contributes a narrow accent role for selected diagrams and the Creative Lab, not a multi-gradient background system.
- The original lattice—not a borrowed object or repeated visual trend—provides recognizability.

Direction B remains a credible alternative if the owner prefers a quieter, content-first experience. No objective award score or recognition is claimed for this direction.

## 3. Proposed art direction

### Composition

- Use an asymmetric editorial grid with strong left alignment and intentional negative space.
- Allow large display type to be a primary visual element, while keeping ordinary body copy within a reading measure.
- Use thin rules, small technical labels and section indices sparingly; secondary metadata must remain legible and must not become ornamental noise.
- Use varied project presentation—an editorial feature, a concise list, selected image-led studies—rather than identical rounded cards.
- Keep the content sequence meaningful when every visual layer is removed.

### Color

**Selected for Phase 03:** Palette D / Mineral Signature (light editorial surface with mineral-green accent and a dark stage available for the spatial artwork). The owner approved this package on 1 December 2026; usability/contrast refinements remain possible. See `boards/color-systems.html#d`.

- Warm paper canvas: `#E9E6DE`; raised/alternate canvas: `#E3E0D6`.
- Soft surface: `#F4F1E8`; elevated surface: `#DCDAD1`.
- Primary ink: `#1D2420`; secondary: `#46514B`; muted: `#5D665F`.
- Mineral accent: `#415F52`; hover `#334B40`; active `#263B31`.
- Pale lime `#CDE96D` is a graphic/highlight accent only where paired with dark ink or a dark stage. It is not readable as text on the light paper palette.
- Dark stage study: near-black/forest surface with light type and an optional lime point. Treat this as a separate visual region, not a global dark theme decision.
- Optional accent gradient is limited to one spatial artwork transition; no ambient gradient wash across content sections.

**Accessibility note:** preliminary WCAG contrast calculations for this palette show primary ink/canvas 12.70:1, secondary 6.63:1, muted 4.77:1, and mineral green/canvas 5.64:1. Lime/paper is only 1.09:1 and must not carry text or UI meaning. Recalculate all final interactive states and focus indicators in context before approval.

### Typography

**Selected for Phase 03:** System B — Instrument Serif display, Manrope for headings/body, IBM Plex Mono for technical metadata ([typography board](boards/typography-systems.html)). The owner selected this system on 1 December 2026. Specimen files in `fonts/` include family-level OFL texts but are Latin-subset research samples; full glyph coverage still needs verification.

- Instrument Serif Regular for display headlines and very limited editorial pull-phrases; avoid setting long passages in the display face.
- Manrope 400–500 for body copy and 600–700 for headings/navigation; test the whole interface at actual reading sizes.
- IBM Plex Mono 400 for dates, status, section identifiers and short technical values; never use tiny monospace to simulate a terminal.
- Responsive display type should scale fluidly but preserve natural line wrapping.
- Verify Persian/Dari/Arabic glyph support if localization becomes a requirement; the bundled specimens do not prove coverage.

System A (Space Grotesk + IBM Plex Sans + Plex Mono) is the strongest alternate if a more technical, sans-led identity is preferred. Do not ship both type systems together by default.

### Imagery and material

- Use an owner-approved authentic portrait only if Hamayoon supplies one. Photo direction: natural/controlled editorial light, human expression, uncluttered background, useful crop range; no false lab or workplace props.
- Prefer original procedural linework, restrained architecture-inspired geometry, project diagrams and actual interface captures.
- AREA visuals must accurately reflect the project’s current status. The conceptual diagram in the image-direction board is explicitly not a finished system screen or verified implementation flow.
- Do not use random space photos, generic AI imagery, photorealistic stock portraits, or mock interfaces presented as completed product evidence.
- Textures should be subtle, rights-cleared and used only when they contribute to a material idea.

## 4. Signature visual proposal

**Name:** Signature Lattice  
**Purpose:** a bespoke visual artifact representing structure emerging through exploration—not a literal model of AI, a live requirements graph, or a claim about AREA’s internal functionality.

### Appearance

A sparse, asymmetric field of custom curves/lines, paired contours and a few distinct control points. Its shape should feel authored, not a default torus, wire sphere, neural network or particle cloud. Light reveals the structure and a small subset of points; the background remains quiet.

### Behavior

- Default state: low-motion idle form or fully static drawing.
- Optional pointer state: local light or slight parallax inside the scene only.
- Optional scroll behavior: one measured assembly/disassembly, only if it clarifies a section transition.
- Touch: tap can select a state if useful; no hover assumption.
- Reduced motion: no parallax or automatic assembly; expose the static drawing.
- WebGL unavailable/slow: immediately show the SVG fallback, with the same adjacent text and navigation.

### Implementation constraint (future phase)

Prototype SVG composition first, then one isolated Three.js/R3F scene. Load after primary page content, cap pixel ratio, keep geometry/texture count modest, pause while offscreen, and test on ordinary mobile hardware. Do not add heavy post-processing unless a measured visual benefit justifies the cost. The centerpiece remains optional to comprehension and route navigation.

**Alternative:** Folded Blueprint. Use if the owner values process clarity over a more abstract, ownable form.

## 5. Proposed hero composition

**Recommended study:** Hero 02’s asymmetric type composition with the lattice as a bounded visual, not a full-screen gate. The final homepage is outside this phase.

Working headline (copy proposal): **“I’m exploring how software can make complexity usable.”**  
Supporting context: **“Software Engineering student at Kabul University, exploring full-stack development, AI and digital experiences through study and making.”**  
Provisional actions: **Selected work** and **About**.

This wording communicates direction and current stage without asserting seniority or unsupported outcomes. It must be reviewed by Hamayoon for voice before publication. The page should still communicate his name, role and work before the 3D visual has loaded.

## 6. Motion principles

- Motion is a precise information/feedback device, not a required decoration on every section.
- Prefer restrained opacity, clip-mask and position reveals; avoid moving large text through the viewport on every scroll.
- Project interactions must work with keyboard focus and touch.
- Magnetic button behavior is optional and should be disabled under reduced motion.
- Avoid scroll hijacking and smooth-scroll dependency at this stage.
- Centralize timing/easing tokens only after motion tests; keep nonessential animation absent or replaced under `prefers-reduced-motion`.
- No content may depend on an animation finishing before it can be read or used.

## 7. Component system implications

Preserve Phase 00 component structures. After approval, refine semantic tokens and visual variants rather than rebuilding the component inventory. Likely additions are `SignatureVisualStage`, static fallback, `ProjectStageBadge`, `ProjectEvidenceFigure`, `EditorialIndex` and `ProcessDiagram`. See `component-refinement-report.md` for detailed mapping.

## 8. Performance, accessibility and responsive principles

- Keep body copy and navigation in the normal document flow.
- Use explicit image dimensions/aspect ratios and lazy-load noncritical artwork.
- Support desktop, tablet, mobile and small mobile through layout re-composition, not simply shrinking.
- Preserve the essential message at 360 px and with reduced motion.
- Use semantic headings, keyboard-visible focus, non-color status signals, labeled forms and adequate touch targets.
- Keep the signature scene independent from the page layout; use a static fallback for WebGL absence and reduced motion.
- Evaluate all color states with real contrast tests. This specification’s provisional palette is not final accessibility certification.

## 9. Approved foundation vs. remaining refinements

**Approved for Phase 03 by the owner on 1 December 2026:** Direction D / Hybrid Digital Signature; Palette D; Typography B; full-name primary wordmark; HJH secondary monogram; light reading theme; SVG-first Signature Lattice. The owner allows refinement for genuine usability, visual consistency or technical reasons while keeping the selected direction intact.

**Still open for detailed design review:**

- Exact wordmark/monogram drawing, scale, spacing and favicon rendition.
- Exact component-level color/focus states after page-context review; Palette D is selected, but this is not a complete accessibility certification.
- Font glyph coverage, particularly Dari/Persian/Arabic if localization is required.
- Lattice geometry, responsive crop and any optional motion beyond the approved SVG-first foundation.
- Owner portrait, project screenshots, verified social/contact details and final copy.
- Page-level layout and interaction details; Phase 03 is responsible for presenting these for review.
- Production implementation and any WebGL prototype; neither is part of this phase.

## 10. Owner approval record

**Selected for Phase 03:** Hybrid Digital Signature with Swiss Editorial Futurism structure, Palette D, Typography B, full name as primary wordmark, HJH as secondary monogram, light reading theme and SVG-first Signature Lattice.

**Decision date:** 1 December 2026.  
**Scope:** Phase 03 design foundation. Fine details may be refined for real usability, consistency or technical reasons; the selected direction must not be replaced without owner review.  
**Phase 03 status:** in progress.  
**Phase 04 gate:** owner reviews and approves the completed page designs before implementation.

This is an approved direction foundation, not an approved final website or production brand implementation.
