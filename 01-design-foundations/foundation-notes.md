# Design foundation notes

## Status and use

This is a provisional design foundation. It is deliberately neutral and replaceable; it is not the DIGITAL SIGNATURE brand identity. The component preview uses a small subset of these roles to demonstrate structure, not to establish a final look.

### Source of truth

- Editable values and named roles: `tokens/design-tokens.json`
- CSS custom-property mapping: `tokens/tokens.css`
- Component usage and variants: `../02-reusable-components/component-library.md`

Update the JSON and CSS together. Component styles should consume semantic roles such as `--color-text-primary`, not literal hex values. Keep any theme mapping intentional rather than mechanically inverting colors.

## Provisional token choices

### Color

The initial sample uses warm neutral paper, dark ink, low-contrast borders, and a muted blue-green accent solely so component structures are visible. No color has passed final contrast review or owner approval. Semantic success, warning, error and focus roles are included now to avoid ad hoc status colors later.

Before approval:

1. Test foreground/background combinations for WCAG contrast in normal, hover, active, focus, disabled and error states.
2. Check accent usage for meaning beyond color (underline, icon, text, border or label).
3. Test both theme studies with actual photography, project screenshots and the 3D concept.
4. Confirm dark and light surfaces are art-directed separately.

### Typography

The token roles separate display, headings, body, small text and technical metadata. Current CSS fallbacks are intentionally ordinary system fonts. Candidate font families live in the separate typography research board; no web font is loaded here. When a family is approved, document its license, weights, axes, glyph coverage, hosting approach and file budget.

### Layout and spacing

- Desktop content is capped at 84rem; reading text at 43rem.
- Grid references: 12 columns desktop, 8 tablet, 4 mobile. Use the grid as a guide, not a mandate for every component.
- Spacing values use a quarter-rem base scale with selected larger steps.
- Section spacing uses `clamp()` so it adapts smoothly, then changes by breakpoint.
- Breakpoints are practical working values and should be refined against real content and viewport testing.

### Shape, elevation and layering

The starter system uses restrained radii and a single soft shadow token. This avoids prematurely committing to either a sharp editorial style or a rounded product UI. Layer tokens reserve space for sticky navigation, overlays and notifications; keep stacking contexts local where possible.

### Motion

Duration and easing values are a palette for later motion design, not an instruction to animate every component. Use CSS for simple focus/hover/state changes. For reduced motion, remove or replace nonessential spatial movement while keeping status feedback and information available.

## Responsive breakpoints

| Mode | Working width | Layout guidance |
|---|---:|---|
| Small mobile | 360px and below | Single column; compact but readable; no hover-only behavior; keep important controls visible. |
| Mobile | 360–767px | Four-column conceptual grid; stacked navigation and cards; use full-width touch targets where useful. |
| Tablet | 768–1023px | Eight-column conceptual grid; preserve editorial asymmetry only where text remains comfortable. |
| Desktop | 1024–1599px | Twelve-column grid; allow composition and whitespace while preserving reading width. |
| Wide | 1600px and above | Maintain content max width; do not stretch paragraphs or enlarge controls without reason. |

Primary review sizes include 360×800, 390×844, 768×1024, 1024×768, 1280×800 and 1440×900. These are references, not a fixed support list.
