# Hero Concepts & Selected Storyboard

The Phase 03 homepage keeps its exact content, composition and light reading theme. These are motion explorations for the existing hero, not replacement hero designs. Content is visible in its final layout from first paint; the storyboard describes optional enhancement only.

## Three concepts

### A — Lattice Unfold / selected

- **Initial state:** Settled Phase 03 hero, full name, headline, body, CTAs and static lattice visible. No loading screen.
- **Sequence:** Eyebrow eases in 4 px/opacity (220 ms). Headline block settles 8 px/opacity (360 ms). SVG lattice linework draws in from center nodes outward (560 ms), then two node accents appear (160 ms). Supporting paragraph and CTAs receive only a 4 px/opacity settle (220 ms), overlapping the lattice draw. Total motion ≤700 ms.
- **Easing:** Interface for eyebrow/actions; `--ease-enter` for headline; `--ease-editorial` for lattice.
- **Interaction:** Fine-pointer desktop may create 1–2 px parallax of the lattice stage only. Motion follows one smoothed pointer target, clamps at the stage edge, and settles within 220 ms after pointer exits. CTA remains non-magnetic.
- **Desktop:** Full 2D SVG draw; no WebGL required.
- **Tablet:** Same draw, no parallax.
- **Mobile:** Compact static SVG or reduced line subset; no pointer response or continuous motion.
- **Reduced motion:** Final static SVG and fully visible text; no draw, transform, stagger or parallax.
- **Why selected:** Strong link to approved Signature Lattice, distinctive without a new identity, light to implement and easy to disable.

### B — Spatial Field / not selected as default

- **Initial state:** Static lattice SVG and complete content, with a restrained dark stage.
- **Sequence:** If a future measured WebGL prototype is separately approved, a single depth layer fades over the SVG in 360 ms after intersection; no spinner. Geometry subtly separates by depth over 560 ms; no orbiting camera or full-viewport takeover.
- **Easing:** `--ease-page` for fade; `--ease-spatial` for low-amplitude camera target.
- **Interaction:** Fine pointer tilts the scene at most ±2°; target smoothing 180 ms. Touch drag is optional, clearly bounded, with reset on release; never required to read content.
- **Desktop:** One isolated lattice scene, 30 FPS cap, device-pixel-ratio cap; stop when idle/offscreen.
- **Tablet/mobile:** SVG only by default; no WebGL on mobile in the first release.
- **Reduced motion:** Static SVG only; do not load the scene.
- **Trade-off:** Most immersive, but higher implementation/performance/accessibility cost and adds no content. Not appropriate as the default portfolio opening.

### C — Editorial Signal / not selected

- **Initial state:** Complete headline and lattice visible; slight 6 px offset only for the decorative art.
- **Sequence:** Headline lines reveal through a simple rectangular clip (two lines, 240 ms each, 60 ms stagger); the lattice remains still; CTA underline enters last. No per-letter typewriter.
- **Easing:** `--ease-enter`, `--motion-editorial` capped at 560 ms.
- **Interaction:** No pointer response. Focus/hover affects only CTA underline.
- **Desktop:** Larger mask sweep emphasizes the display line breaks.
- **Mobile:** Same two-line logic only if headline wraps cleanly; otherwise static. Never overflow a clipped line.
- **Reduced motion:** Text at final position, no clip or delay.
- **Trade-off:** Clear and affordable but typographic motion is less tied to the original lattice signature.

## Selection matrix

| Criterion | A / Lattice Unfold | B / Spatial Field | C / Editorial Signal |
|---|---|---|---|
| Approved D identity | Strong / lattice itself moves | Strong, but adds spatial language | Moderate / focuses on type |
| Content access | Immediate | Immediate if SVG remains baseline | Immediate when non-clipped fallback is honored |
| Performance | High | Lowest | High |
| Reduced-motion parity | Excellent | Excellent if scene not loaded | Good |
| Mobile | Static/light vector | SVG only | Risk of crop/wrap complexity |
| Decision | **Selected** | Future optional enhancement only | Not selected |

## Selected sequence — frame-by-frame

| Time from first paint | Visible event | Duration | Notes |
|---:|---|---:|---|
| 0 ms | All hero content and SVG visible in final layout. | — | Baseline; no hidden text or loading state. |
| 0–220 ms | Eyebrow opacity 0.92→1 and y-offset 4→0 px, if enhancement class is active. | 220 ms | Optional; a near-static entrance. |
| 60–420 ms | Headline block opacity 0.94→1 and y-offset 8→0 px. | 360 ms | Whole line/block, no per-word split. |
| 90–650 ms | SVG stroke reveal from inner intersection to outer frame. | 560 ms | Only the decorative stroke; no route or layout movement. |
| 180–400 ms | Supporting copy and CTAs settle by 4 px; overlap with artwork. | 220 ms | Keeps the reading order; no sequential lock. |
| 650–700 ms | Two node accents reach final opacity. | 160 ms, overlaps | No pulse or loop. |

The `[hero-storyboard.svg](hero-storyboard.svg)` is a static timing strip; `motion-playground.html` demonstrates the three concepts interactively.
