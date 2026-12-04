# Phase 04 — Motion Design & Interaction System

**Status:** Motion design specification and isolated visual prototype prepared.  
**Source foundation:** Phase 03 D / Palette D / Typography B / full-name wordmark / HJH secondary monogram / light reading theme / SVG-first Signature Lattice.  
**Scope:** Design system, page motion map, interaction library, storyboard and a non-production HTML/CSS/JS demo. No production site code or 3D implementation is included.

## Start here

- [Motion system specification](motion-system.md) — principles, tokens, responsive rules, reduced motion, performance and implementation notes.
- [Hero concepts & storyboard](hero-storyboard.md) — three directions, selection rationale and frame-by-frame selected concept.
- [Signature centerpiece behavior](signature-centerpiece.md) — SVG default, optional 3D contract, input, state, fallback and performance guardrails.
- [Page-by-page motion map](page-motion-map.md) — navigation and every public page.
- [Micro-interaction library](micro-interactions.md) — trigger, response, timing, easing, keyboard/touch and reduced-motion behavior.
- [Motion playground](motion-playground.html) — isolated prototype for three concepts; defaults to selected Concept A.
- [Motion QA checklist](motion-qa.md) — scope coverage, static checks and review limitations.
- [Phase 03 QA gate](../03-website-ui-ux-design/phase03-qa-gate.md) — source-level design QA and limitations carried into motion work.

## Foundation boundary

The approved static SVG lattice remains the default. Motion enhances but never gates content. No new palette, type direction, page layout, dark-theme switch or personal/project evidence is introduced. The authored journeys remain hypotheses. Missing content is not invented or animated as if real.

## Review boundary

This package is a design specification and interaction prototype, not a production implementation. The live prototype is intentionally dependency-free, isolated from Phase 03 routes, and does not load WebGL. Owner review, rendered viewport review and accessibility/device testing are still needed before implementation. Changes to Phase 03 page structure should be reflected in the page-motion map before development.
