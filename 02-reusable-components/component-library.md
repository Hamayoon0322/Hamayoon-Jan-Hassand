# Reusable component library — Phase 00

**Status:** structural foundation; provisional styling  
**Audience:** future design and implementation phases  
**Companion:** `previews/component-foundation.html`

The component sheet is a responsive **inventory preview**, not the homepage, a complete page, or production code. It uses illustrative text and neutral tokens to show hierarchy. The system is intentionally modular: later art direction may make it typographic, image-led, spatial, light, dark, sparse or expressive without requiring a new information architecture.

## Component contract

Every component should:

1. Have one clear responsibility and descriptive name.
2. Separate content from appearance; use semantic token roles.
3. Expose only variants with meaningful differences.
4. Define keyboard, focus, disabled, loading and error behavior where applicable.
5. Work at mobile, tablet and desktop widths without requiring hover.
6. Preserve visible labels and readable contrast.
7. Respect reduced-motion preferences.
8. Avoid fake content or meaning that is not supported by project facts.

## Naming and variant convention

Use names such as `Button/Primary`, `ProjectCard/Featured`, `SectionIntro/Default` and `Nav/Compact`. Keep variants limited to useful axes:

- **Intent:** primary, secondary, quiet, destructive (only if needed).
- **Size:** compact, default, large.
- **State:** default, hover, focus-visible, pressed, disabled, loading, error, success.
- **Layout:** horizontal/stacked, standard/featured, compact/expanded.

Do not create a separate component for every page-specific color, spacing, or content arrangement. Prefer composition and documented responsive behavior.

---

## 1. Navigation

### `BrandMark/Placeholder`
- **Purpose:** reserves space for a wordmark or monogram; does not invent a final logo.
- **Content:** text label `DIGITAL SIGNATURE` in the preview; future approved mark can replace it.
- **Variants:** wordmark, monogram, wordmark-plus-descriptor.
- **Behavior:** link to site root; accessible name should identify destination.
- **Responsive:** reduce size on mobile; maintain clear tap target.

### `PrimaryNavigation`
- **Purpose:** consistent access to core public routes.
- **Desktop pattern:** mark, primary route links, optional theme control; no forced fixed/sticky behavior until tested.
- **Mobile pattern:** compact bar plus menu trigger; menu opens as a labeled dialog or disclosure, with focus management and Escape handling.
- **States:** current route, hover, focus, expanded, collapsed.
- **Accessibility:** semantic `<nav>` with an accessible label; current route identified with `aria-current`; keyboard reachable.

### `MenuTrigger`
- **Purpose:** mobile menu open/close control.
- **Variants:** icon-only with accessible label, text-plus-icon.
- **States:** default, focus, expanded.
- **Touch:** aim for a 44×44 CSS-pixel target; keep the actual icon visually balanced.

### `ThemeControl/Placeholder`
- **Purpose:** reserves a potential theme preference control; theme support is not yet decided.
- **Behavior:** if implemented, label and announce current mode; persist preference only after privacy/behavior decision.
- **Responsive:** may move into mobile menu; never remove access if themes ship.

---

## 2. Buttons and links

### `Button/Primary`
- **Purpose:** one prominent action within a local context.
- **Variants:** default, compact, large; optional leading/trailing icon.
- **States:** hover, focus-visible, pressed, disabled, loading.
- **Use:** avoid multiple competing primary actions in one group.

### `Button/Secondary`
- **Purpose:** important but subordinate action.
- **Variants:** outline, tonal or neutral fill; final appearance set later.
- **States:** same interaction states as primary.

### `Button/Text`
- **Purpose:** low-emphasis action or inline navigation.
- **Requirements:** visible hover and focus; underline or another non-color affordance where needed.

### `Button/Icon`
- **Purpose:** compact control with one obvious action.
- **Requirements:** accessible name, focus ring, minimum touch target; do not use for an action whose meaning is ambiguous without a label.

### `Button/Magnetic-Placeholder`
- **Purpose:** design exploration only for pointer-enhanced movement.
- **Fallback:** ordinary button remains fully functional on touch, keyboard and reduced motion.
- **Guardrail:** no cursor-following displacement by default; test for motion sensitivity and usability before approval.

### `Button/Download`
- **Purpose:** download résumé or a named file.
- **Content:** explicit file type/size when known; never imply a PDF exists before it is supplied.
- **States:** default, focus, downloading, unavailable.

---

## 3. Typography components

### `Type/DisplayHeading`
- **Purpose:** oversized editorial title.
- **Variants:** standard, compact, constrained-width; optional one highlighted fragment.
- **Behavior:** content-first wrapping; do not force per-character animation.
- **Responsive:** fluid sizing via `clamp()`, line breaks reviewed at small mobile widths.

### `Type/SectionHeading`
- **Purpose:** clear section hierarchy and navigation landmark.
- **Variants:** numbered, plain, split with metadata.
- **Rule:** semantic heading levels follow document outline, not visual size alone.

### `Type/Subheading`
- **Purpose:** short explanatory line below a heading.
- **Responsive:** keep measure comfortable and avoid centered text as a default.

### `Type/Body`
- **Purpose:** paragraph and long-form reading.
- **Variants:** body, lead, small, reading-width.
- **Requirements:** robust line height, selectable text, readable links.

### `Type/Eyebrow`
- **Purpose:** section index, category, status or context label.
- **Requirements:** never use it as the only source of essential information; maintain contrast and readable size.

### `Type/TechnicalMetadata`
- **Purpose:** dates, technologies, roles, status and compact structured facts.
- **Variants:** inline, stacked, definition list.
- **Requirements:** do not use monospace so small that it becomes illegible.

### `Type/Highlight`
- **Purpose:** emphasis in a sentence.
- **Variants:** color, weight, underline, background mark; choose based on final palette and contrast.
- **Rule:** emphasis must not convey meaning only through color.

---

## 4. Layout primitives

### `Layout/MainContainer`
- **Purpose:** shared maximum width and responsive gutters.
- **Variants:** content, wide, reading.
- **Rule:** prose uses reading width; full-bleed media can escape the container intentionally.

### `Layout/Section`
- **Purpose:** consistent section rhythm and optional anchor target.
- **Options:** `id`, top/bottom spacing token, background role, overflow behavior.
- **Responsive:** reduce vertical spacing deliberately, not by a universal shrinking rule.

### `Layout/ResponsiveGrid`
- **Purpose:** controlled column structure.
- **Variants:** 12/8/4 conceptual columns; 2/3/4-card layouts as content requires.
- **Rule:** card widths and gaps must avoid awkward widows and overflow.

### `Layout/TwoColumn`
- **Purpose:** text/media or complementary content split.
- **Variants:** equal, 40/60, 60/40; reverse only when order remains meaningful.
- **Mobile:** stack in semantic reading order; avoid CSS order that contradicts the DOM.

### `Layout/Asymmetric`
- **Purpose:** editorial composition with unequal column spans.
- **Guardrail:** asymmetry must not sacrifice reading hierarchy or mobile clarity.

### `Layout/EditorialSplit`
- **Purpose:** large statement paired with metadata or explanatory copy.
- **Mobile:** stack with heading first and labels kept close to related content.

### `Layout/FullWidthVisual`
- **Purpose:** image, diagram, video or future 3D composition.
- **Rules:** provide aspect ratio, accessible caption/alt strategy, loading state and fallback.

---

## 5. Cards

Cards should not all share one visual treatment by default. Surface, border, image ratio and hover behavior are tokenized choices for later art direction.

### `ProjectCard/Standard`
- **Content:** title, short truthful description, status, type, technologies, optional thumbnail, clear destination.
- **Status vocabulary:** Completed, In Progress, Research, Experiment, Concept.
- **States:** default, hover, focus-visible; entire card link only if it contains no conflicting nested actions.
- **Mobile:** tap target and text remain clear; no hover-dependent details.

### `ProjectCard/Featured`
- **Purpose:** one selected work item with more visual/typographic weight.
- **Variants:** image-led, type-led, editorial split.
- **Guardrail:** featured does not mean commercially successful; describe why it is selected.

### `CaseStudyPreview`
- **Content:** project name, role/contribution if verified, stage/status, concise problem or learning context.
- **Requirement:** do not imply a completed product when the work is unfinished.

### `ExpertiseCard`
- **Content:** area, short explanation, evidence links, learning/exploration context.
- **Avoid:** fabricated percentage, unsupported seniority, decoration-only skill meter.

### `ArticleCard`
- **Content:** title, summary, category, date, estimated reading time if calculated, optional cover.
- **Responsive:** preserve readable title width and metadata association.

### `ExperimentCard`
- **Content:** title, status, short technical explanation, tools, demo or media when available.
- **States:** prototype unavailable, paused, interactive; always provide noninteractive summary.

### `ProfileInformationCard`
- **Content:** verified fact label and value; suitable for education, current focus or contact details.
- **Privacy:** do not publish private data without explicit approval.

---

## 6. Content and media components

### `SectionIntroduction`
- **Purpose:** section label, heading and optional introductory paragraph.
- **Variants:** compact, editorial split, centered only when justified.

### `ProjectMetadata`
- **Purpose:** consistent status, date, category, role and tech information.
- **Rule:** show only known fields; missing data is omitted rather than guessed.

### `TechnologyTags`
- **Purpose:** small list of technologies actually used or explored.
- **Variants:** inline, grouped, compact.
- **Rule:** tags are metadata, not proficiency claims.

### `ImageGallery`
- **Purpose:** project and editorial imagery.
- **Requirements:** meaningful alt text, captions when useful, explicit dimensions/aspect ratios, keyboard-accessible zoom if provided.
- **States:** loading, missing asset placeholder, error.

### `MediaPlaceholder/Video`
- **Purpose:** reserve future video/interactive media without pretending a demo exists.
- **Label:** “Video preview placeholder — replace with approved media.”
- **Rules:** no autoplay with sound; provide controls and captions/transcript as applicable.

### `QuoteBlock`
- **Purpose:** attributable quotation or original reflection.
- **Rule:** identify speaker/source; no fabricated testimonial or quote.

### `TimelineItem`
- **Purpose:** verified chronology for education, project stages or learning history.
- **Mobile:** vertical chronological flow; dates associated with their event.

### `Statistics/Placeholder`
- **Purpose:** reserves a possible metric treatment only if real, sourced metrics later exist.
- **Default:** hidden; do not show made-up zeroes, percentages or counts.

---

## 7. Interaction components

### `Accordion`
- **Purpose:** reveal optional details while preserving a compact layout.
- **States:** closed, open, focus, disabled if relevant.
- **Accessibility:** native disclosure where sufficient, or correct button/region semantics; keyboard operable.
- **Motion:** height transition optional; instant state change under reduced motion.

### `Tabs`
- **Purpose:** switch between related views when content is mutually exclusive.
- **Accessibility:** implement tablist/tabpanel keyboard behavior, or use a simpler disclosure if complexity is unjustified.
- **Mobile:** prevent horizontal clipping; allow wrap/scroll with visible affordance if necessary.

### `FilterControls`
- **Purpose:** filter work, journal or lab items.
- **States:** default, selected, disabled, no-results.
- **Accessibility:** communicate selected filter and result count; support keyboard and reset.
- **Mobile:** wrap controls or provide a labeled native select; never rely on hover.

### `SearchField`
- **Purpose:** query a defined collection.
- **Parts:** visible label, input, optional clear action, result status.
- **Accessibility:** announce result changes without excessive live-region chatter.

### `Modal/Dialog`
- **Purpose:** focused confirmation or media/detail view only when a route/inline disclosure is insufficient.
- **Behavior:** focus trap, initial focus, Escape close, return focus, backdrop semantics, scroll containment.
- **Mobile:** fit viewport and account for browser safe areas.

### `Tooltip`
- **Purpose:** short supplemental nonessential hint.
- **Rule:** never place the only definition or essential action inside a hover-only tooltip.
- **Mobile:** tap/focus behavior must be explicit.

### `Dropdown/Menu`
- **Purpose:** small set of related commands or options.
- **Behavior:** keyboard navigation, focus return, Escape, outside dismissal where expected.
- **Guardrail:** use native select for standard form selection when it is the most usable option.

### `LoadingIndicator`
- **Purpose:** communicate a real pending operation.
- **Variants:** inline spinner, skeleton, progress bar only when progress is measurable.
- **Reduced motion:** provide static status or restrained opacity change.

### `Toast/Notification`
- **Purpose:** transient success/error feedback after an action.
- **Accessibility:** appropriate live-region role, sufficient duration, dismiss control when needed; persistent form errors stay inline.

---

## 8. Footer and contact components

### `ContactCTA`
- **Purpose:** provide a clear, low-friction next action.
- **Content:** verified email/form route and accurate collaboration context.
- **Variants:** compact inline, editorial block; no unverified availability statements.

### `SocialLinks`
- **Purpose:** link to verified, owner-approved public profiles.
- **Requirements:** visible text labels or accessible names; external-link behavior communicated where useful.
- **Default:** omit unknown links rather than show fake handles.

### `MainFooter`
- **Content:** brand placeholder, route links, verified social/contact destinations, legal/privacy links if required, copyright.
- **Responsive:** stack in meaningful groups; no tiny type or dense icon strip.

### `CopyrightMetadata`
- **Purpose:** ownership and optional update metadata.
- **Rule:** do not imply a corporate entity or legal status not supplied by the owner.

---

## 9. Shared state inventory

For any interactive component, review only the states it needs:

| State | Visual/behavior expectation |
|---|---|
| Default | Clear affordance and readable content. |
| Hover | Optional pointer feedback; never the only cue. |
| Focus-visible | Strong visible outline, not suppressed; preserve offset against surfaces. |
| Pressed/selected | Communicate activation persistently where appropriate. |
| Disabled | Explain or clearly convey unavailability; retain readable contrast. |
| Loading | Show real pending operation and prevent accidental duplicate submission where appropriate. |
| Empty/no results | Plain-language explanation and a way to reset/search again. |
| Error | Inline, actionable explanation; preserve user input. |
| Success | Confirm the completed action and next step. |
| Reduced motion | Remove or replace nonessential movement; keep the state change understandable. |

## 10. Responsive rules

- **Desktop:** use whitespace and editorial asymmetry selectively; keep line lengths constrained and controls consistently aligned.
- **Tablet:** reduce column spans before reducing type; allow split compositions to stack when content becomes cramped.
- **Mobile:** prioritize one clear reading sequence; transform navigation; stack cards and multi-column content; provide comfortable targets and spacing.
- **Images:** use explicit aspect ratios and intentional `object-position` per crop; never crop important text/UI evidence.
- **Touch:** do not depend on hover, magnetic behavior, fine pointer tracking or tiny controls.
- **Motion:** reduce spatial movement and parallax under `prefers-reduced-motion`; keep progress and feedback visible.
- **Overflow:** avoid horizontal scroll except deliberate, accessible carousels; test all specified viewports and long labels.

## 11. What remains provisional

- Final palette and whether one or both themes ship.
- Typeface pair and loading method.
- Wordmark/monogram and icon family.
- Card shape, borders, textures and depth language.
- Navigation behavior and whether it is sticky.
- Motion library and interaction intensity.
- Final layout grid and exact breakpoints.
- 3D composition and fallback.
- Actual portfolio copy, images, project evidence and social links.

The component sheet and this specification should be revised after Phase 01 selects the creative direction, then formalized in Phase 02.
