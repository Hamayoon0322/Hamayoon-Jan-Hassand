# Page-by-Page Motion Map

All motion is an optional layer on the Phase 03 layouts. Final content/layout is the default. Shared timing/easing names reference [motion-system.md](motion-system.md).

## Global navigation / all routes

| Element | Trigger and response | Timing/easing | Keyboard/touch/reduced motion |
|---|---|---|---|
| Initial header | Static, visible on first paint; no entrance sequence. | 0 ms | No motion required. |
| Header on scroll | Remains in document flow; no shrink/hide transform. | None | Predictable, no scroll tracking. |
| Active route | Persistent underline and text emphasis; underline may draw when route changes. | 160 ms / `--ease-interface` | Active route also has text/ARIA state; state remains with motion off. |
| Link hover | Color + underline scale from left; max 160 ms. | 160 ms / `--ease-interface` | Focus-visible outline immediate; touch receives pressed color only. |
| Mobile `<details>` menu | Native state change; contents may fade/translate 4 px on open/close. | 160 ms / `--ease-enter` | Summary ≥44×44; Enter/Space toggles; Escape closes and returns focus in implementation; reduced motion is immediate. |
| Theme control | Not present; no theme switch or transition. | — | Approved light reading theme is preserved. |
| Focus | Visible outline appears immediately and stays while focused. | 0 ms | Never suppressed by hover or animation. |

## Homepage `/`

| Section/element | Motion specification | Reduced-motion/static state |
|---|---|---|
| Hero eyebrow/headline/body | Concept A. All copy is visible at baseline; optional one-time entrance uses 8 px max vertical offset, block-level opacity and short stagger. No character-by-character typewriter. | Final position immediately; no hidden text. |
| Signature Lattice | SVG strokes draw from center-to-edge over ~560 ms, one pass, with two small node highlights; no glow pulse. Desktop may allow ≤2 px pointer parallax behind a fine-pointer media query. | Static SVG; no draw, parallax, drift or canvas. |
| Hero CTAs | Same shared button/link feedback as micro-interaction catalog. | Immediate color/outline state. |
| AREA feature | One-time media/copy wrapper reveal when 15% visible; 8 px/320 ms; no project screenshot zoom. Link hover changes border only. | Visible at all times; status text unchanged. |
| Expertise cards | Reveal as a group, max 3 cards with 40 ms stagger (≤80 ms added delay); no animated skill ratings. | Static cards and area labels. |
| Process list | Emphasize the current/ordered step only if user navigates to it; do not auto-draw a long timeline. Optional single rule reveal at 320 ms. | Full list visible without motion. |
| About/portrait slot | If authentic portrait exists later, fade image opacity over 220 ms without zoom/crop change. Current empty placeholder stays still. | Placeholder and copy stay static. |
| Lab + Journal previews | Reveal card wrapper once; empty labels remain persistently visible. No fake preview shimmer. | Static cards and honest empty states. |
| Closing CTA | Short opacity reveal only; button feedback shared. | Static CTA. |
| Footer | No slide-up; divider and links are static. | Static. |

## Work archive `/work`

- **Featured AREA:** keep geometry stable; optional media opacity reveal once. Status remains static, never color-only.
- **Project rows/cards:** on hover/focus, border darkens and media moves at most 1 px/160–220 ms. No scale-up, tilt or magnetic cursor.
- **Filter chips:** pressing a chip immediately updates selected state; result region crossfades over 160 ms only if content is actually filtered. If implementation changes page height, use a short opacity transition (220 ms) with normal document flow; no FLIP if it causes layout jank.
- **Search:** debounce behavior is a product decision, not a motion decision. Announce result count via polite live region; do not animate each keystroke. Keep query and focus.
- **Empty/no-result state:** appear with 160 ms opacity only; explanatory text always available. Preserve filter/search controls and offer a clear reset.
- **Reduced motion:** controls update immediately; no spatial entrance.

## Case study `/work/[slug]`

- **Project title/hero:** title static at first paint; real media may fade in over 220 ms after load. Reserve image ratio to prevent layout shift.
- **Long-form sections:** no paragraph-by-paragraph reveal. Optional section wrapper opacity/4 px reveal once, 320 ms, but default to static if text is long or the reader is already scrolling quickly.
- **AREA diagram:** draw only the diagram paths once over 360 ms when in view, without altering labels or implying an executable flow. Static labeled concept diagram remains fallback.
- **Code blocks:** no animated typing; copy interaction in micro catalog. Focusable horizontal scroll only where necessary.
- **TOC/reading position:** native anchor jump; optional short 180 ms fade on target heading, never move focus without intent. Reading-progress indicator is a 2 px noninteractive visual bar; no animated text.
- **Previous/next project:** simple opacity/underline feedback; no shared-element assumption until real assets exist.

## Expertise `/expertise`

- Taxonomy and skill/interest groups use static rows or a single once-only 320 ms section reveal.
- Do not animate percentage bars, rankings, orbiting technology logos or unsupported proficiency claims.
- If future categories are filterable, use Work filter behavior and preserve keyboard focus.
- Optional capability diagram remains a static SVG with a one-time path highlight; no continuous rotation.

## About `/about`

- Bio copy remains static/readable; portrait fade is optional only after a real owner-approved asset arrives.
- Education timeline is a static list. A line may fade in once over 320 ms, but entries do not slide along it.
- No parallax on portrait or personal details. Existing missing dates/details stay omitted or labeled for owner input.

## Lab `/lab`

- Experimental treatment is contained inside each experiment card/demo; never shares global event listeners or changes global scroll.
- Card hover receives the shared 1 px border/opacity response. An actual interactive demo may respond only to direct input (pointer, keyboard, touch) and must expose an obvious reset/stop.
- Filtering uses Work behavior. Expandable details use native `<details>` or an accessible disclosure, 160 ms height/opacity only if the content remains in normal flow; default open/closed state must be understandable without animation.
- Empty experiment state stays still; do not animate a fake placeholder as if it were a real experiment.

## Journal `/journal`

- Article rows/cards have a border/underline response; optional one-time wrapper reveal on initial entry only.
- Filters/search update states with the Work pattern and a polite result announcement.
- Empty archive remains clearly labeled. No auto-advancing feature carousel.

## Article `/journal/[slug]`

- Body text remains completely static while reading.
- Reading progress is a restrained 2 px bar; expose equivalent text only if needed, and do not announce every progress tick to screen readers.
- TOC uses native anchors; optional target-heading opacity cue is 160 ms and does not trap focus.
- Figure imagery fades 220 ms after load only if dimensions are reserved. Captions do not move.
- Code-copy button uses 100 ms pressed feedback + explicit “Copied”/error live message; no clipboard claim unless API confirms.
- Related content uses standard card feedback; no animated auto-scroll.

## Now `/now`

- Current focus/status is shown immediately. A dated update may fade in as one block (220 ms) on initial load; no pulsing “live” indicator.
- Update list is static and chronological; if refreshed, indicate the changed date and message in text, not just a color/animation.

## Résumé `/resume`

- Screen and print views are content-first. No timeline animation, number counter or animated skill meter.
- Optional PDF action uses button interaction only; do not suggest a download until a real PDF exists.
- Print stylesheet removes all transitions and visual-only motion; no page entrance when printing.

## Contact `/contact`

- Focus ring immediate; label/helper placement remains stable.
- Validation text and icon appear together without shaking field or moving focus unexpectedly. Invalid submission focuses the first invalid field only after user submits.
- Loading only occurs after a real request begins; button shows text “Sending…” and a small nonessential spinner. Keep a timeout/error path.
- Success/error containers use border/icon/text and role/live-region semantics; opacity ≤160 ms is optional. Do not rely on green/red or motion alone.
- The current Phase 03 form is a static design specimen and does not send/store data. The “preview only” note is static, not a consent control.

## Cross-route transitions

- Where supported, same-origin route transition is 180 ms opacity with ≤4 px movement using View Transitions API; fallback is immediate regular navigation.
- No navigation mask, loading screen, sound or delayed content. If JS fails, route links still work.
- Shared project image continuity is only a future option if real, identical source media exists on both routes.
