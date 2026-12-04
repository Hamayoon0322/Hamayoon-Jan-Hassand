# DIGITAL SIGNATURE — Image & Media Guidelines

**Status:** provisional guidelines, consistent with Phase 01 art direction.  
**Required truthfulness:** do not fabricate personal photography, project screenshots, product output, metrics or testimonials. AREA is an academic project in development exploring human-in-the-loop AI assistance for requirements engineering.

## Image roles and ratios

| Role | Preferred ratio | Presentation | Content/rights rule |
|---|---|---|---|
| Owner portrait | Master 4:5; derivatives 1:1, 3:2 and 16:9 crops | Natural, considered light; paper/quiet backdrop; crop follows eye/face-safe area. | Only owner-supplied or owner-approved image with web/social usage permission. No stock or generated person represented as Hamayoon. |
| Project cover | 16:10 or 3:2 | Project-specific crop or original art; evidence label/caption outside image. | Actual capture only if project owner verifies it. Concept art labeled “concept study.” |
| Case-study hero | 16:9; optionally 2:1 for a wide process image | Preserve relevant interface/diagram content; avoid decorative crop that removes evidence. | Include context caption, status and alt text. Do not imply product completion. |
| Article cover | 3:2 or 16:10 | Type-led cover or authored diagram; article title stays live text. | Only for a real, published or explicitly draft article; no unrelated stock illustration. |
| Gallery figure | Asset-specific, default 3:2 | Editorial 2-up / full-width / sequential; 12–20 px gap; caption 12–14 px. | Group as a narrative. Avoid mixed heights without an intentional reading sequence. |
| Video poster | 16:9 | Static thumbnail with visible play affordance and title; player loads on request. | Real video only; provide captions/transcript where applicable; no autoplay sound. |
| Signature artwork | Responsive 16:9 or content-led square-ish scene | Original vector linework; contained dark-green stage with minimal glow. | Artwork must not masquerade as AREA data or screenshot. Static SVG first. |
| Admin/product interface imagery | 16:10 or 16:9 | Real capture with redaction, caption and responsive crop. | No dashboard mock or product screenshot until it exists and is verified. Out of Phase 02 page design scope. |
| Texture/background | Decorative, no information-bearing ratio | Subtle authored line/grid, only behind suitable contrast-safe surface. | Prefer CSS/vector authored here; any model/texture/photograph needs provenance and license record. |

## Crop and art direction

- Reserve aspect ratio before load; define intrinsic dimensions and focal point to prevent layout shift.
- Use `object-fit: cover` only when the crop can safely lose edges. For UI, diagrams and text-bearing screenshots use `contain` or an uncropped viewport.
- Store crop focal point per asset (`object-position`) and review desktop, tablet and mobile independently; a single center crop can cut out a face or diagram label.
- Do not add contrast-reducing filters, fake film grain or luminous overlay by default. If a subtle material effect is selected later, use an original/rights-cleared source, keep the texture below text contrast and provide a flat fallback.
- Keep core color surfaces separate from photographs. The visual language relies on warm paper, precise mineral lines, original lattice art and verified project evidence—not stock images.
- Keep decorative background geometry non-semantic and hide it from screen readers. Provide a real text summary beside informative diagrams.

## Alt text and captions

- Describe the image’s purpose, not every visible pixel. Keep alt concise for informative images; decorative imagery uses empty alt or CSS background.
- For project interfaces, identify the view and actual project state (“AREA research prototype, in development”) only when verified; do not infer feature capability from a mock.
- For diagrams, provide an adjacent text explanation or structured list. SVG title/description can supplement but not replace complex explanation.
- Captions name provenance, stage and interpretation when necessary: e.g., “Concept diagram — proposed flow, not a verified AREA screen.”
- Do not include “image of” unless it improves clarity. Avoid alt containing unsupported claims or repeating an adjacent full paragraph.

## Loading and playback behavior

- Lazy-load below-the-fold image/video; do not lazy-load a hero background that is needed for first content if it causes visible blanking. Prioritize text and primary content.
- Reserve intrinsic aspect ratio and use a lightweight local placeholder/skeleton on the same surface color.
- If media fails, preserve the content label and show a stable fallback. Do not leave a broken-image icon in the final system.
- Video is click-to-play by default, muted only if user chooses, with captions/controls and a poster. Respect data-saving preferences where practical.
- Galleries use buttons with accessible names; no auto-advancing carousel by default. If a carousel is later required, include pause, previous/next, slide count, focus management and swipe alternative.
- Do not ship oversized full-resolution source images; later production requires compressed responsive formats and actual network/performance tests.

## Signature visual container contract

1. **Fallback first:** original SVG line study is the initial visual asset and reduced-motion baseline.
2. **Scene boundary:** a defined container with reserved ratio/min-height; no canvas covering navigation/body copy.
3. **Loading:** static vector appears immediately; optional WebGL enhancement may replace/augment it only after feature detection and idle/visible scheduling.
4. **Mobile:** use simplified SVG or very low-complexity scene; do not assume GPU capacity or hover.
5. **Reduced motion:** remove parallax/assembly; keep content and a stable shape.
6. **Unsupported/slow:** no WebGL, texture downloads or post-processing are required to understand the site; use static fallback.
7. **Resource limits:** proposed future work only—cap device pixel ratio, keep geometry/light count modest, avoid large maps and heavy bloom, pause offscreen. Measure against ordinary smartphones and the stated i7 8th-generation / 16 GB laptop.
8. **Truth in labeling:** lattice is an original identity artwork, not real-time AI, user analytics, or product output.

## Asset provenance and approval record

For every production asset record: filename, author/creator, source URL or creation process, license/permission, date acquired, allowed crop/derivatives, model/texture provenance if relevant, owner consent, alt/caption, and usage locations. Phase 01 reference screenshots remain research-only and must not be republished. No production photo is currently approved.
