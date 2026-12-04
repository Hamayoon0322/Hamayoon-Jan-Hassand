# DIGITAL SIGNATURE — Global Motion System

**Phase:** 04 / Motion design specification  
**Foundation:** Owner-selected Phase 03 D system. This document defines motion for the existing layouts; it is not a redesign or production implementation.  
**Selection:** Hero Concept A / “Lattice Unfold” (see [storyboard](hero-storyboard.md)).

## 1. Motion principles

1. **Content first:** Real page content is readable at first paint. Motion never gates navigation, copy, forms or evidence.
2. **One signature, many quiet details:** The lattice is the single high-intensity motion moment. Other elements use restrained feedback.
3. **Cause and response:** Pointer, keyboard, touch, scroll and form changes receive a direct and predictable response.
4. **Continuity over spectacle:** Preserve element position, size and identity through state changes; avoid random entrance directions.
5. **Natural but designed:** Short ease-out feedback; slightly longer ease-in-out editorial movement; no spring/bounce unless conveying a real elastic physical property.
6. **Readable pacing:** No per-character type animation, no moving long-form text, no scroll-jacking, no forced pauses.
7. **Progressive enhancement:** Static SVG and fully visible content are the baseline. JS, view transitions and any future 3D are optional.
8. **Respect attention and battery:** Animate once when helpful; pause offscreen; no perpetual motion on the public pages.

## 2. Static vs. motion-ready elements

| Keep static / stable | Motion can add value |
|---|---|
| Body copy, long-form article text, project facts, timelines, data tables, code samples and empty-state meaning | Button press/hover/focus, route underline, menu disclosure, filter/search state change, subtle media reveal, diagram stroke emphasis |
| Wordmark geometry, color tokens, layout grid, content order, light reading theme | Lattice line drawing and very small pointer parallax on capable desktop only |
| Project status labels and form errors/success text | A short opacity/transform transition alongside the always-visible text/label |
| All useful information and links when motion is disabled | One-time, viewport-triggered editorial entrance for selected section wrappers |

Never animate or restyle a real project screenshot to imply interactivity that the project does not have. Keep AREA’s conceptual diagram clearly labeled in all states.

## 3. Timing tokens

All durations are milliseconds. Use these named values; do not create component-specific arbitrary durations.

| Token | Duration | Use |
|---|---:|---|
| `--motion-instant` | `0ms` | Immediate state changes and reduced-motion mode |
| `--motion-very-fast` | `100ms` | Press feedback, checkbox/toggle state, focus cue |
| `--motion-fast` | `160ms` | Link underline, filter selection, small icon response |
| `--motion-standard` | `220ms` | Button, menu disclosure, input feedback, card border/position |
| `--motion-slow` | `360ms` | Small media reveal, section entrance, filter-result crossfade |
| `--motion-editorial` | `560ms` | Hero headline/lattice sequence; maximum non-blocking editorial move |
| `--motion-route` | `180ms` | Optional page fade via View Transitions API; never a route-loading delay |

Do not delay page content while waiting for a motion token. The original Phase 02 timing values remain historical aliases: fast 120 ms, standard 200 ms, emphasized 320 ms, spatial 520 ms. Phase 04 uses the values above for clarity and should update the production token source once separately approved.

## 4. Easing tokens

| Token | Curve | Use |
|---|---|---|
| `--ease-interface` | `cubic-bezier(.2,.7,.2,1)` | Most UI transitions; quick response without overshoot |
| `--ease-enter` | `cubic-bezier(.16,1,.3,1)` | Short reveal that settles into place |
| `--ease-exit` | `cubic-bezier(.4,0,1,1)` | Leaving state; brisk, no bounce |
| `--ease-page` | `cubic-bezier(.22,.61,.36,1)` | Page fade/short editorial translation |
| `--ease-editorial` | `cubic-bezier(.22,.8,.25,1)` | Lattice draw and headline entrance |
| `--ease-spatial` | `cubic-bezier(.16,1,.3,1)` | Low-amplitude pointer target interpolation |

Avoid `linear` except for a progress value or a technical stroke reveal. No spring physics are required for the approved identity.

Implementation token reference (design-only; merge into production tokens only after approval):

```css
:root {
  --motion-instant: 0ms;
  --motion-very-fast: 100ms;
  --motion-fast: 160ms;
  --motion-standard: 220ms;
  --motion-slow: 360ms;
  --motion-editorial: 560ms;
  --motion-route: 180ms;
  --ease-interface: cubic-bezier(.2, .7, .2, 1);
  --ease-enter: cubic-bezier(.16, 1, .3, 1);
  --ease-exit: cubic-bezier(.4, 0, 1, 1);
  --ease-page: cubic-bezier(.22, .61, .36, 1);
  --ease-editorial: cubic-bezier(.22, .8, .25, 1);
  --ease-spatial: cubic-bezier(.16, 1, .3, 1);
}
@media (prefers-reduced-motion: reduce) {
  :root { --motion-very-fast: 0ms; --motion-fast: 0ms; --motion-standard: 0ms;
    --motion-slow: 0ms; --motion-editorial: 0ms; --motion-route: 0ms; }
}
```

CSS transitions still need `@media` behavior for spatial transforms and infinite animations; duration tokens alone do not guarantee a reduced-motion experience.

## 5. Motion intensity

| Level | Range | Intended use | Limits |
|---|---|---|---|
| **Subtle** | 100–220 ms; 0–2 px displacement | Focus, hover, press, active underline, input | No scale larger than 1.015; no essential state depends on it |
| **Expressive** | 220–360 ms; 4–12 px or opacity/mask | Selected card/media/section transition | One-time, short stagger; no pinned scroll narrative |
| **Signature** | 360–560 ms; low-amplitude spatial movement | Homepage lattice + headline sequence only | Single scene, no preloader, no forced completion, reduced motion returns to SVG |

The intensity level describes a system family, not permission to use the maximum on every component.

## 6. Navigation behavior

- **Initial:** Header is visible and settled. No logo reveal, delayed nav, scroll lock or page-wide loading treatment.
- **Scroll:** Keep the Phase 03 header in normal document flow; do not auto-hide or shrink. The active route underline may transition in 160 ms. No sticky header transformation is needed for these page lengths.
- **Hover:** Link color and underline change in 160 ms, `--ease-interface`; underline draws from left using `transform:scaleX`, transform origin left.
- **Keyboard:** Focus outline appears immediately (0 ms) and remains visible. `:focus-visible` must not be hidden by hover styles. Enter activates the link; no focus animation delay.
- **Mobile menu:** Native `<details>` open/close state is immediate for semantics; list may fade/translate 4 px over 160 ms only when motion is allowed. Keep the summary at least 44×44 CSS px. Escape closes in the production behavior; return focus to the summary.
- **Theme:** Omitted. The approved light reading theme remains; the dark lattice stage is local art, not a theme state.
- **Active route:** Keep a persistent underline and/or text weight/color change. It must not rely on movement or color alone.

## 7. Hero concepts and selected sequence

Three concepts are evaluated in [hero-storyboard.md](hero-storyboard.md). **Concept A, Lattice Unfold, is selected.** The text and CTAs are already visible in the default state. On first visit, JS may add a restrained motion class after confirming `prefers-reduced-motion: no-preference`; animate the artwork first and only a small opacity/position entrance on the text. Replays are user-triggered in the playground, not automatic in production.

Sequence target: eyebrow 220 ms; headline block 360 ms; body/actions 220 ms; lattice stroke 560 ms, overlapping. Total perceived entrance ≤700 ms. No spinner, no video, no shader initialization gate. Static SVG is displayed instantly; if JS or WebGL is unavailable, no visual difference in content or navigation.

## 8. Page transitions

- Preferred: native View Transitions API for same-origin route navigation, feature-detected and progressively enhanced; 180 ms opacity crossfade with at most 4 px vertical movement.
- Fallback: normal browser navigation with no artificial wait or overlay.
- Shared element: only the project title/cover may share continuity between Work and its case study if a real cover exists. Do not make the browser wait for media.
- Do not animate every page section during route navigation. Keep page transition under 220 ms and respect reduced motion.
- For anchor links, preserve native browser behavior. If a smooth anchor scroll is later used, set `scroll-margin-top` for targets and turn smooth behavior off for reduced motion; do not trap focus.

## 9. Scroll-reveal system

- Default CSS displays every element at full opacity and final position.
- Optional enhancement: IntersectionObserver adds a class only after hydration, for nonessential visual wrappers. Never apply `opacity:0` to important content before JS executes.
- Trigger when ≥15% of the target enters view, with a bottom root margin around `-12%`; animate once, not on every scroll reversal.
- Reveal from 8 px below to rest, opacity 0.92→1, over 320–360 ms with `--ease-enter`.
- Stagger sibling cards by 40 ms, max 3 siblings and max total added delay 80 ms. For a larger list, reveal in groups or do not stagger.
- Do not reveal long text paragraph-by-paragraph; animate the containing media or a single section label only.
- No sticky/pinned sequences, scroll hijacking, parallax on text, or changes to document flow. Reserve media dimensions before entrance to prevent layout shift.

## 10. Responsive motion behavior

| Context | Behavior |
|---|---|
| Desktop / fine pointer | Selected hero lattice draw; optional 1–2 px pointer parallax if performance/reduced-motion checks pass. Pointer is smoothed and clamped; no cursor-follow text or magnetic controls. |
| Tablet / mixed pointer | Keep the lattice draw; remove pointer parallax. All hover states have focus and active equivalents. |
| Mobile / coarse pointer | No hover dependence, no parallax, no WebGL by default. Keep tap feedback and the static SVG. Scroll reveal is limited to opacity or omitted. |
| Low power / save-data / hidden tab | Skip optional 3D; pause offscreen work and continuous effects. |
| Reduced motion | No spatial entrance, no parallax, no continuous idle, no smooth scroll or page transition. Content remains at final state. |

Use `pointer: fine`, `hover: hover`, `prefers-reduced-motion`, `navigator.connection?.saveData` (where supported) and `document.visibilityState` as hints, never as the only way to access a feature.

## 11. Reduced-motion specification

When `prefers-reduced-motion: reduce` is active:

- Render all headings, body copy, nav items, controls, status messages and media in their final position immediately.
- Disable hero line drawing, pointer response, 3D rotation, ambient drift, parallax, large transforms, smooth scrolling and route transitions.
- Preserve immediate button pressed/selected/focus state, filter results, form status text and keyboard feedback. Use instant border/color/state changes or a very brief opacity change ≤100 ms only if it remains comfortable.
- Do not replace movement with flashing, pulses, rapid fades or repeated attention cues.
- A user-initiated replay control may be omitted or remain a no-op under reduced motion; it must never force the animation.

## 12. Performance and implementation choices

**Technology decision:** CSS transitions for simple states; a small IntersectionObserver utility for opt-in scroll reveals; native View Transitions API only where supported. No GSAP or Motion for React is needed for the specified 2D motion. If the optional 3D prototype is approved later, use one isolated React Three Fiber/Three.js canvas; do not add a second animation framework around that scene.

- Prefer transform/opacity; animate border/color only for small controls. Do not animate width, height, top/left, grid tracks or large box shadows.
- Lazy-load an optional 3D module only after the hero is in view, user motion preference is known, and device/data hints allow it. Static SVG loads first.
- If 3D is later built: cap DPR at 1.25 on mobile and 1.5 desktop, target ≤30 FPS for subtle response, pause offscreen/hidden, use on-demand rendering when idle, dispose resources on route change, and keep a no-WebGL fallback.
- Avoid registering a pointer listener per object. One passive pointer handler on the hero updates a smoothed target; remove it on teardown. No global scroll listener for section reveals.
- Use `will-change` only during an active transition and remove it afterward.
- Measure with CPU throttling and real low/mid-range phones before launch; no performance budget is claimed by this design document.

## 13. Signature centerpiece contract

The SVG-first/default-versus-optional-3D behavior is fully specified in [signature-centerpiece.md](signature-centerpiece.md): idle, pointer/touch, camera, rotation, depth/light, scroll, state transition, mobile fallback and performance budget. The idle state is intentionally static; no perpetual animation is required.

## 14. Page-specific motion map

See [page-motion-map.md](page-motion-map.md) for the complete route inventory, including Home, Work, case study, Expertise, About, Lab, Journal, Article, Now, Résumé and Contact.

## 15. Micro-interaction details

See [micro-interactions.md](micro-interactions.md) for each trigger, response, state, timing, easing, keyboard/touch and reduced-motion behavior. Motion never replaces a persistent state label or field error.

## 16. Quality review

Designer self-review against the requested weights; not usability research, performance measurement or accessibility certification.

| Criterion | Weight | Score | Reason |
|---|---:|---:|---|
| Visual quality and sophistication | 20% | 17/20 | One original identity motion, deliberate restraint; no rendered owner feedback yet. |
| Brand consistency | 15% | 15/15 | Uses approved D foundation and static lattice; no new theme or identity. |
| Interaction quality | 15% | 13/15 | Clear state feedback and keyboard/touch parity designed; not implemented/tested in product. |
| Performance and efficiency | 15% | 13/15 | CSS/IO first, 3D optional; no device benchmarks yet. |
| Accessibility | 15% | 13/15 | Reduced-motion and non-motion state behavior specified; AT/user audit remains. |
| Responsive behavior | 10% | 8/10 | Desktop/tablet/mobile behavior specified; no rendered physical-device check. |
| Technical feasibility | 10% | 9/10 | Minimal stack and fallbacks; route framework and real-device profile need confirmation. |
| **Total** | **100%** | **88/100** | Design specification and demo ready for review, not production approval. |

## 17. Implementation priorities

1. **Priority 1 — Essential interface feedback and navigation:** keyboard focus, active link, menu, buttons, fields, filter/search states and accessible form feedback.
2. **Priority 2 — Homepage hero and signature experience:** selected SVG-first sequence; 3D remains optional and requires separate measured prototype approval.
3. **Priority 3 — Project, page and scroll transitions:** restrained list updates, case-study media, article anchors and optional route fade.
4. **Priority 4 — Secondary decorative/experimental interactions:** Lab-only previews and optional related-card polish, only after content exists and a performance review passes.

## 18. Approval/implementation gate

This motion package has a design-level QA pass based on the current Phase 03 source. It may be reviewed as the Phase 04 design deliverable. Do not translate the demo directly to production. Before implementation, review the Phase 03 rendered pages and this motion system at real viewport/device sizes; supply missing owner content; run keyboard, screen-reader, reduced-motion and performance tests; then approve the implementation phase separately.
