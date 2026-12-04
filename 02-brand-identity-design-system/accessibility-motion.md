# DIGITAL SIGNATURE — Accessibility & Motion Specification

**Status:** provisional design specification; no code conformance audit has been performed.  
**Target:** WCAG 2.2 AA as a design goal, with keyboard, mobile, zoom and reduced-motion behavior included from the start.  
**Related:** `color-system.html`, `tokens/tokens.css`, `component-catalog.md`.

## 1. Color and contrast

Contrast uses WCAG relative luminance calculations on the exact opaque HEX pairs listed below. Ratios are design checks, not a complete audit of components, imagery or browser rendering.

| Foreground / background | Ratio | Use / result |
|---|---:|---|
| `#1D2420` / `#E9E6DE` | 12.70:1 | Primary ink on canvas; AAA for normal text. |
| `#46514B` / `#E9E6DE` | 6.63:1 | Secondary text; AA. |
| `#5D665F` / `#E9E6DE` | 4.77:1 | Muted text; AA, modest margin—do not add opacity. |
| `#415F52` / `#E9E6DE` | 5.64:1 | Mineral accent on canvas; AA. Underline text links. |
| `#FFFFFF` / `#415F52` | 7.04:1 | Primary button label; AAA. |
| `#F4F1E8` / `#1D2420` | 14.03:1 | Light text on contained dark stage; AAA. |
| `#CDE96D` / `#1D2420` | 11.67:1 | Lime graphic label on dark stage; AAA. |
| `#CDE96D` / `#E9E6DE` | 1.09:1 | **Fail:** never use lime as light-theme text/icon/control. |
| `#24543A` / `#E6F1E8` | 7.53:1 | Success status; AAA. |
| `#775000` / `#FFF2D1` | 6.44:1 | Warning status; AA. |
| `#9E3029` / `#FCE9E7` | 6.17:1 | Error status; AA. |
| `#315B60` / `#E8F1EF` | 6.53:1 | Informational status; AA. |
| `#294A38` / `#E1E8E0` | 7.89:1 | Selected state; AAA. |
| `#757D76` / `#F4F1E8` | 3.76:1 | Visible control boundary; meets 3:1 non-text check on this surface. |
| `#757D76` / `#E9E6DE` | 3.40:1 | Visible control boundary; meets 3:1 on canvas. |
| `#5D665F` / `#DCDAD1` | 4.25:1 | Disabled ink/surface; disabled controls have an AA exception, but aim for legible disabled labels. |

**Rules:**

- Pair status color with written status, icon/shape or border; never convey success/error/selection by hue alone.
- `#C1C0B8` is decorative division only, not a required interactive boundary. Use `#757D76`, a contrasting fill, or both for controls.
- Test boundaries against every adjacent surface; alpha/translucency changes the calculation.
- Gradients and image overlays do not have one stable contrast ratio. Keep essential copy on solid backing or sample every affected region/crop.
- Recheck text at intended size/weight and all hover, pressed, selected, disabled, error and focus states.

## 2. Typography and readability

- Body copy target: 16 px Manrope with 1.65 line height; lead 17–18 px with 1.55–1.6.
- Supporting copy: 14 px only for secondary content; do not shrink to fit a fixed card.
- Captions and metadata: 12 px minimum; mono labels should wrap and retain at least 1.4 line height.
- Long-form measure: 58–72 characters per line; titles can be narrower by design.
- Text should reflow at 320 CSS px and at 200% zoom without loss of content or two-dimensional scroll (except genuinely complex data, which is not a default portfolio pattern).
- Preserve user text-spacing overrides; do not clip text with fixed heights.
- Keep semantic heading order separate from visual size.
- Ensure the font fallback remains legible if the WOFF2 fails. Current research specimens are Latin-subset; glyph coverage for Dari/Persian/Arabic is unverified.

## 3. Focus, keyboard and visible controls

- Focus-visible token: 3 px solid `#1D2420`, 3 px offset on light surfaces. On the dark stage, use a light separator/outer ring plus dark inner ring; check both edges.
- Never remove browser focus without a more visible replacement. No focus ring may be clipped by overflow or sticky headers.
- Follow logical DOM order; avoid positive `tabindex` and CSS visual reordering.
- Navigation exposes current route with `aria-current`; buttons announce expanded/pressed/selected/loading state as appropriate.
- Icon-only buttons require an accessible name. Decorative SVG is hidden from assistive tech; meaningful SVG has a title/description or text equivalent.
- Menus/dialogs require Escape behavior and focus return. Tabs require correct arrow-key behavior or should be replaced by simpler disclosure semantics.
- Hover detail has a keyboard-focus equivalent and is never the only source of content.

## 4. Target size and touch

- Aim for 44×44 CSS px for navigation, buttons, icon controls and close actions; maintain 8 px separation where adjacent targets could be confused.
- If a visual icon is smaller, expand the hit region without creating overlap.
- Touch behavior must not require hover, magnetic response, cursor tracking, right-click or drag precision.
- Avoid hidden floating controls over content; account for safe areas and browser UI.

## 5. Forms and errors

- Every field has a persistent visible label; placeholder text is example/hint only.
- Identify required format and limits before input when relevant.
- Link field help/errors using described-by relationships; summarize errors when multiple fields fail and preserve entered values.
- Error text states what happened and how to recover. Color is supplementary.
- Do not mark success until a real operation succeeds. Loading, error and empty states must be authored before a production form exists.
- Native HTML controls are preferred unless the custom interface provides a clear accessibility advantage and full keyboard support.

## 6. Motion foundation

| Token | Duration | Intended use |
|---|---:|---|
| `motion.instant` | 0 ms | Immediate state changes; reduced-motion default for nonessential movement. |
| `motion.fast` | 120 ms | Button press, focus ring/color, small icon feedback. |
| `motion.standard` | 200 ms | Hover/fill/underline and small disclosure feedback. |
| `motion.emphasized` | 320 ms | Short section reveal or modal enter/exit; not every card. |
| `motion.spatial` | 520 ms | Optional contained lattice transformation; one intentional event, not a loop. |

Easing: `ease-standard cubic-bezier(.2,.7,.2,1)` for state changes; `ease-enter cubic-bezier(.16,1,.3,1)` for a gentle entrance; `ease-exit cubic-bezier(.4,0,1,1)` for dismissal. Avoid overshoot and long chained motion.

### Motion principles

- Microinteraction feedback should not create layout shift. Prefer color/underline/opacity; avoid large scale or positional movement.
- Entrances may use restrained opacity and a short 4–8 px translation once; do not hide content until scroll triggers.
- Page transitions must preserve browser navigation, back/forward and route accessibility; a simple instant transition is acceptable.
- Scroll reveal is optional, non-blocking and never controls reading order. Avoid scroll hijacking and mandatory smooth scrolling.
- Signature Lattice behavior: static SVG baseline; optional subtle local response; one measured assembly only if owner approves and it clarifies the transition. Do not create a continuous idle loop by default.
- Pause expensive or repeating motion when offscreen, when the document is hidden, or when the user requests reduced motion.
- No sound by default; if a future experiment introduces sound, it must be user-initiated with visible controls.

### Reduced motion behavior

Under `prefers-reduced-motion: reduce`, remove parallax, camera movement, scroll-linked transforms, automatic reveal/assembly and magnetic behavior. Replace with the same static art and immediate state transition. All content, focus and action remain available. A user-facing toggle should be considered only if the site creates meaningful motion beyond OS preference.

## 7. Responsive accessibility checks

Review at 320×568, 360×800, 390×844, 768×1024, 1024×768, 1280×800 and 1440×900; also test 200%/400% zoom where applicable, portrait/landscape, keyboard-only, touch, reduced motion, high contrast/forced colors, and no-web-font/media fallback. These are a planned checklist, not completed usability testing.

## 8. Conformance boundary

This document is a design-time accessibility specification. It is not a claim of WCAG 2.2 AA compliance. No production implementation, assistive-technology test, automated audit or user test has been run in Phase 02. Record issues and retest once interactive components are implemented in their actual context.
