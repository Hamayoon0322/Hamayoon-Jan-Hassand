# DIGITAL SIGNATURE — Component Catalog & Contracts

**Status:** provisional Phase 02 design-system specification, derived from the unapproved Phase 01 recommendation.  
**Visual companion:** [`component-gallery.html`](component-gallery.html).  
**Foundation source:** Phase 00 `02-reusable-components/component-library.md` and `previews/component-foundation.html` are preserved. This file refines that inventory; it does not replace the Phase 00 source or claim production implementation.

## How to read this catalog

The components refer to shared profiles so they remain consistent without copying the same values into every row. Each component row identifies its purpose/anatomy, variants, dimensions, type, color, spacing, surface, states, responsive behavior and token dependencies. Any exception is named in the row.

### Shared visual profiles

| Profile | Dimensions / type | Color / spacing / surface |
|---|---|---|
| `T-display` | Instrument Serif 400; fluid 56–116 px; `.86–.90` line-height; `−.05em`; measure 10–13ch. | Ink on canvas/surface; space below 16–24 px. S0 or editorial feature. |
| `T-heading` | Manrope 600–700; H1 44–72 px, H2 34–48 px, H3 26–32 px, H4 20–22 px; 1.0–1.25 leading; negative tracking 0 to −.045em. | Primary text; 8–16 px internal hierarchy gaps. |
| `T-body` | Manrope 400; 16 px (17–18 px lead), 1.55–1.65 leading, 58–72ch. Small variant 14 px / 1.55, only for supporting content. | Primary/secondary text on paper; no opacity reduction. |
| `T-meta` | IBM Plex Mono 400–500; 12 px default, 11 px eyebrow; 1.4–1.55 leading; `.02–.10em` tracking; short labels. | Muted or mineral; never the sole carrier of essential information. |
| `C-primary` | 44 px minimum height; 12–16 px inline / 10–12 px block padding; label 12 px Plex Mono 500. | Mineral fill `#415F52`, white text; hover `#334B40`, pressed `#263B31`; S0. |
| `C-quiet` | 44 px minimum target; same label as primary. | Transparent or paper; control border `#757D76`; ink text; hover paper-alt. |
| `F-default` | 48 px min height; input padding 12 px; body 16 px. | Paper surface; control border `#757D76`; ink text; help text secondary. |
| `S-editorial` | Natural height; card padding 16–24 px; radius 0–4 px by use. | Ivory `#F4F1E8`, quiet 1 px border, no shadow; image/art may lead. |
| `S-utility` | Natural height; 12–16 px padding; radius 2–4 px. | Ivory or subtle canvas; semantic state colors; visible outline for controls. |
| `S-feature` | Aspect ratio by asset; 20–32 px padding. | Variable image, artwork or paper; metadata remains on solid backing. |
| `S-stage` | Full-width contained frame; min-height specified by host; radius 0–4 px. | Forest-black `#1D2420`, stage ink `#F4F1E8`; lime only as dark-stage graphic. |
| `FOCUS` | 3 px solid `#1D2420`, offset 3 px. | Visible on paper and dark stage; test dark focus offset with a light outer separator. |

### Shared state contract

- **Default:** visible affordance, stable layout, no essential information hidden.
- **Hover:** pointer-only enhancement; never the only cue. Use 120–200 ms and `ease-standard`.
- **Focus-visible:** `FOCUS`, never remove the outline. Ensure overflow does not clip it.
- **Pressed/selected:** persistent non-color cue plus tokenized color or underline; optional 1 px press movement.
- **Disabled:** actual disabled state only when unavailable; use the disabled semantic pair and explain why when practical. Do not rely on opacity.
- **Loading:** show only during a real pending action; prevent accidental duplicate action; preserve labels.
- **Success/error/empty:** text + suitable icon/border + semantic pair; errors remain adjacent and actionable.
- **Reduced motion:** remove spatial transform/scroll reveal; immediate state swap or restrained opacity. No user task depends on animation.

### Responsive contract

At 1280 px and above use 12 columns, 32–40 px gutters, page margins 48 px, max content 1440 px. At 1024–1279 use 12 columns / 28 px gutter / 36 px margin. At 768–1023 use 8 / 24 / 28 px. At 480–767 use 4 / 20 / 20 px. Below 480 use 4 / 16 / 16 px. In multi-column components, preserve DOM reading order; stack before text gets cramped. All interactive targets aim for 44×44 CSS px; native controls may retain platform appearance when clearer.

## A. Navigation components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `PersonalWordmark` | Identifies owner; full name, optional descriptor. | Full name, stacked name, compact text, monogram companion. | 12–22 px Manrope 650–700; 1.1 leading; 0.02em tracking; 8 px descriptor gap. S0/S-editorial. | Default/focus link; stack/shorten spacing on narrow mobile, never obscure the full identity on first use. | `font-sans`, text-primary, space-2, border only as needed. Spell out Hamayoon Jan Hassand in primary contexts. |
| `NavigationLink` | One route link; text and active marker. | Plain, active, external, route-group item. | 12–13 px Mono 500; min 44 px target; horizontal padding 8–12 px. | Hover underline; focus-visible; active underline + `aria-current`; mobile disclosure entries fill width. | `T-meta`, accent-primary, FOCUS. Do not communicate route solely by color. |
| `DesktopNavigation` | Main `<nav>` with wordmark, route list, optional utility action. | Standard, compact, transparent over contained hero only. | 64–80 px high; 12-column alignment; 24–40 px group gaps; S-editorial / no pill container. | Default/current/focus; no sticky behavior unless separately tested; at tablet reduce labels/spacing. | `PersonalWordmark`, `NavigationLink`, spacing tokens. Avoid overloading with unapproved theme/command controls. |
| `MobileNavigation` | Compact top row; wordmark and menu trigger. | Closed, open disclosure. | 56–64 px high; 16–20 px side gutters; full-width list items. | Menu disclosure with Escape/focus handling if expanded; no hover dependency; preserve page scroll and focus restoration. | `MenuButton`, `NavigationLink`; native dialog/disclosure pattern to be chosen at implementation. |
| `ActiveNavigationIndicator` | Shows current route without replacing text label. | Underline, short side rule, small dot + text. | 1–2 px rule; 8–12 px offset; no layout shift. | Current state explicit via `aria-current`; visible in high contrast. | accent-primary or ink; do not use lime on paper. |
| `MenuButton` | Toggles mobile nav; icon + accessible name. | Hamburger/close, optional visible “Menu” label. | 44×44 min; 20–24 px icon; C-quiet. | Default/hover/focus/pressed/expanded; name and `aria-expanded` update. | C-quiet, FOCUS; clear close state. |
| `ThemeSwitcher` *(experimental)* | Lets a user choose theme only if a second theme is approved. | Light/dark/system selector; omitted in one-theme release. | 44 px target; native button group or select. | Selected state and accessible current choice; mobile moves to menu. | Theme strategy currently one light theme plus local dark stage. **Do not ship a fake switch.** |
| `CommandPaletteTrigger` *(experimental)* | Optional shortcut to routes/actions if information architecture warrants it. | Icon + label; keyboard shortcut visible only where useful. | 44 px target; 12 px type; utility outline. | Opens accessible dialog; Escape and focus return; keyboard shortcut must not conflict with assistive tech. | Out of default scope; design only if route count/search need is demonstrated. |

## B. Buttons and links

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `Button/Primary` | Main local action; label, optional directional icon. | Default, compact, large, icon-leading/trailing. | 44 px min; compact 40 px only when surrounding target remains 44; padding 12–16 px; Mono 12 px 500; C-primary. | All shared states; loading retains label and uses `aria-busy`. Full-width only on mobile when beneficial. | accent-primary/hover/active, stage-white text, FOCUS. One dominant primary per action group. |
| `Button/Secondary` | Secondary important action. | Outline, neutral fill. | C-quiet dimensions; 12 px Mono 500. | Hover subtle canvas-subtle; clear focus/pressed; mobile same target. | control border, ink, surface. Do not make it visually compete with primary. |
| `Button/Tertiary` | Low-emphasis grouped action. | Tonal, borderless text. | 44 px target; 10–14 px padding. | Hover fill/underline; focus ring. | selected-surface or transparent; avoid ambiguity with static text. |
| `Button/Text` | Inline or low-emphasis navigation/action. | Arrow, underline, quiet. | Text 13–15 px; 44 px target if standalone; visual padding may be smaller inline. | Underline on hover/focus; no color-only change. | accent-primary + `text-decoration`; external destinations labeled. |
| `Button/Icon` | Compact one-action control. | Standard, destructive only if needed. | 44×44 target; 18–22 px icon, 8–12 px glyph box. | Accessible name; states as shared. | C-quiet; icon must be explained by label/title; not for ambiguous actions. |
| `Button/Download` | Downloads a verified file. | File type/size suffix, icon optional. | Same as secondary/primary based on context; 44 px min. | Idle/downloading/unavailable; announce actual result. | Use only when file exists and is current; do not fabricate a résumé asset. |
| `Button/Magnetic` *(experimental)* | Pointer-only motion enhancement to primary action. | Tiny local pull only; no scale wobble. | Inherits primary; visual displacement max 2–3 px, target unchanged. | Disabled for touch, keyboard and reduced motion; normal focus remains. | Not a separate brand style; omit unless tested for comfort and benefit. |
| `Button/FloatingAction` *(conditional)* | Persistent quick contact/utility action if long page needs it. | Icon+label or labeled compact button. | 48–56 px visual; 44 px target; safe-area aware. | Focus, pressed, dismiss/hidden when obstructing; mobile label should remain understandable. | Not default; avoid overlap with browser controls or content. |

## C. Typography components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `DisplayHeading` | Editorial opening statement. | Standard, short multi-line, one emphasized phrase. | T-display; max 10–13ch; margin below 16–24 px. | Natural wrapping; reduce to 56 px minimum at mobile; never letter animate by default. | `font-display`, text-primary, `tracking-display`. |
| `HeroHeading` | First-screen identity proposition. | One/two-column, art-adjacent, text-only fallback. | 52–104 px Instrument 400; `.86` leading; max 10ch. | `clamp`; mobile line breaks reviewed on 320–390 px. | Body retains readable placement; hero meaning independent from 3D. |
| `SectionHeading` | Semantic section anchor. | H1/H2/H3, numbered, split with eyebrow. | T-heading; one spacing unit below; preserve heading hierarchy. | Fluid scale; no skipped semantic level for visual effect. | Ink and heading roles. |
| `Subheading/H4` | Supporting hierarchy within section/card. | Plain, metadata-adjacent. | 20–22 px Manrope 650; 1.25 line-height; max 40ch. | Stack with related label and content. | T-heading. |
| `BodyText` | Paragraph and long-form narrative. | Lead (17–18 px), regular 16 px, supporting 14 px. | 1.55–1.65 line-height; 58–72ch; paragraph gap 12–20 px. | Never below 16 px for main body by default; zoom safe. | T-body; text-primary or secondary. |
| `EyebrowLabel` | Context, section number, category. | Uppercase, sentence case, index. | 11 px Plex Mono 500; 1.4; letter spacing .08em; 6–10 px gap. | May wrap; never clipped or tiny on mobile. | T-meta; not the only content label. |
| `HighlightedText` | Local emphasis in heading or sentence. | Weight, underline, highlighter bar. | Inherits parent size/leading; mark padding 0–2 px. | Non-color emphasis available; no animated type reveal under reduced motion. | Mineral underline or lime block with dark ink only. |
| `TechnicalMetadata` | Dates, stage, role, technology, brief data. | Inline list, definition list, section rail. | 12 px mono; 1.5; group gap 8–16 px. | Stack or hide nonessential metadata only; maintain status text. | T-meta; labels must stay legible and evidence-backed. |
| `SectionIntroduction` | Section number, title and lead. | Editorial split, compact, full width. | H2 + body lead; 16–24 px internal gap; max copy 68ch. | Split stacks at 767 px in DOM order. | Compose existing text roles; no duplicated intro component styles. |

## D. Layout components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `PageContainer` | Main page alignment and max width. | Standard 1440 px, reading 68ch, wide 88ch. | Breakpoint gutters above; centered container. | Gutters reduce to 16 px; avoid accidental horizontal scroll. | `container-max`, `measure-reading`, page gutter. |
| `SectionWrapper` | Semantic page section and vertical rhythm. | Compact 48 px, standard 64–80 px, major 96–128 px. | 0–1 section-specific surface; top/bottom spacing token. | Mobile reduce by one step; preserve chapter separation. | spacing-12 through spacing-32; anchor scroll offset if needed. |
| `ResponsiveGrid` | Aligns cards and content. | 12/8/4 column guide; 2/3-up content grid. | Gaps 16–32 px; columns minmax(0,1fr). | Collapse before min content width; DOM order preserved. | `grid-columns`, `grid-gutter`; not every section must show full grid. |
| `EditorialSplit` | Main statement with copy or metadata rail. | 7/5, 8/4, 5/7 spans. | 24–40 px column gap; body measure held. | Stacks at tablet/mobile when needed. | Grid spans; left alignment; side rail not essential alone. |
| `AsymmetricComposition` | Unequal visual/text areas. | 60/40, 65/35, 40/60. | Align top or baseline; 24–48 px gap. | Reorders only by DOM source; stack on mobile. | Use when it improves hierarchy, not as automatic template. |
| `FullWidthVisual` | Contains image, diagram or signature stage. | Art, verified screenshot, gallery, video. | Explicit ratio/min-height; captions outside image or solid overlay. | Source remains lazy-loadable; fallback dimensions reserved. | Media guidelines; no 3D implementation in Phase 02. |
| `TwoColumnLayout` | Related content pair. | 50/50, 40/60, 60/40. | 20–32 px gap. | Stack with 16–24 px gap; labels stay with content. | Standard grid. |
| `ImageTextComposition` | Evidence image paired with explanatory content. | Image left/right, image above. | 4:3/3:2/16:10 media; caption 12 px; 20–24 px padding. | Mobile image may precede copy if narratively relevant; never force crop. | `S-feature`, image ratios in media guide. |

## E. Project components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `ProjectCard` | Work index item: title, stage, summary, optional visual and destination. | Editorial row, image-led, typographic. | S-editorial; 16–24 px padding; title H3; thumbnail 16:10. | Hover/focus may underline title; no hidden details; stack on mobile. | Stage label as text; omit unknown facts. |
| `FeaturedProject` | One selected work item with greater visual weight. | Image-led, type-led, spatial-stage adjacent. | S-feature; image 16:9 or 3:2; 24–32 px inset. | Desktop asymmetric; mobile linear flow. | Does not imply success or completion; include selection rationale only if factual. |
| `ProjectThumbnail` | Small preview to identify project. | 16:10 default, 1:1 avatar-like only if content demands, 3:2. | Explicit aspect ratio and `object-position`; border 1 px. | Reserve ratio during load; mobile crop may differ with authored value. | Real image, original art or labeled placeholder; no fake UI. |
| `ProjectMetadata` | Status/date/role/duration/discipline facts. | Inline, definition list, stacked. | Mono 12 px; 8–12 px gaps. | Wrap on mobile; omit unknown dates/roles. | Text plus optional color; source verified. |
| `TechnologyTag` | Identifies actual technology in project. | Inline chip, grouped list. | 11–12 px Manrope/Mono; 4–6 px vertical and 8 px horizontal padding. | Wrap; noninteractive by default. | Neutral border, no skill-level implication. |
| `ProjectFilter` | Selects project taxonomy. | All, single, multi only when useful. | 44 px target; visible label; C-quiet; 8 px gap. | Selected state + text/pressed semantics; clear all; single-column/wrapped mobile. | Implement actual filter result announcements. |
| `ProjectGallery` | Ordered media set and captions. | 2-up, editorial mosaic, full-width. | Ratios set per asset; 12–24 px gap. | Keyboard navigation for lightbox; mobile stack; no autoplay carousel. | Captions/alt, explicit dimensions, media guide. |
| `CaseStudyIntroduction` | Project title, status, summary, role and metadata. | Split hero, text-led. | H1/H2 + 17–18 px lead; 68ch; metadata group 16 px. | Semantic order starts with project identity; stacks on mobile. | Stage is explicit; do not imply completion. |
| `CaseStudyContentSection` | Repeatable long-form chapter. | Context, process, evidence, outcome/next steps. | H2 + reading measure; 48–80 px section gap; media may be wide. | Use anchored headings, no scroll-jacking; images lazy-load. | Evidence and status remain accurate. |
| `ProjectNavigation` | Previous/next or back-to-work. | Text links, paired nav, optional index. | 44 px link targets; 16–24 px gap. | Stack on small mobile; no order confusion. | Use real existing destinations only. |

## F. Content components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `ExpertiseCard` | Communicates practice areas with evidence/context. | Simple editorial, grouped evidence. | S-editorial; 16–20 px padding; H4 + 14–16 px copy. | Stack; no hover-hidden proof. | No invented proficiency ratings or skill meters. |
| `ExperienceTimeline` | Chronology of verified experience or learning. | Vertical timeline, plain chronological list. | Marker 8 px, 16–24 px item gap; dates 12 px mono. | Vertical on all breakpoints; markers decorative to screen readers. | Use dates and roles only when supplied/verified. |
| `EducationItem` | Education institution/program details. | Compact, expanded. | H4 + body-small metadata; 16 px padding if surfaced. | Stack metadata on mobile. | Current context: Kabul University / Software Engineering, as confirmed in brief; dates remain omitted until verified. |
| `CertificationItem` | Displays a real certification. | Compact badge/list item. | 14–16 px type; evidence link where available. | Single column mobile. | Render only after owner provides credential, issuer and date. |
| `ArticleCard` | Preview of a real article. | Editorial row, cover-led, compact. | Cover 16:10; H3 18–22 px; 16–24 px padding. | Stack on mobile; dates readable. | No placeholder article presented as published. |
| `ExperimentCard` | Displays a prototype or exploratory work. | Static artwork, interactive preview, video. | S-feature or S-stage; stage label 10–12 px; 20–24 px padding. | Pause/offscreen; static fallback; mobile tap, not hover. | Clearly mark experiment status and runtime requirements. |
| `QuoteBlock` | Attributable quote or personal reflection. | Pull quote, cited quote. | Instrument 28–40 px or body lead; max 24ch; citation 12 px. | Fluid; cite source, not anonymous invented testimonial. | Do not imply external endorsement without permission. |
| `ImageGallery` | Shared media viewing pattern. | Mosaic, linear, 2-up. | Ratios authored; gap 8–20 px. | Keyboard-operable lightbox if present; mobile stack. | Alt, captions, loading/error state. |
| `VideoPreview` | Video poster plus title and play control. | Inline player, external link. | 16:9; controls ≥44 px; caption/transcript region. | No autoplay with sound; reduced motion avoids animated poster loop. | Use real, rights-cleared media only. |
| `SocialLink` | Links to verified public profile. | Text + icon, compact footer link. | 44 px target when icon-only; 12–14 px text. | Focus/visited states; external behavior disclosed. | Omit unknown handles; icon never stands alone without accessible name. |

## G. Form components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `TextInput` | Single-line text. | Default, compact only for dense admin contexts. | F-default; 48 px height; 16 px Manrope; label 12 px above. | Empty/filled/focus/disabled/error; full width on mobile. | Control border and visible label; preserve text after errors. |
| `EmailInput` | Email address with appropriate input type/autocomplete. | Standard. | Same as text input. | Validity/error message; do not announce success before backend exists. | No placeholder-only labeling. |
| `Textarea` | Multi-line message/content. | Short/long; resize vertical. | 112–180 px starting height; padding 12 px; body 16 px. | Focus/error/disabled; mobile full width and resize-safe. | Character count only if limit matters and is real. |
| `Select` | Standard finite choice. | Native select preferred; custom only if justified. | 48 px min; label above; indicator 16 px. | Keyboard/native platform behavior; selected/disabled/error. | Must not mimic button without select semantics. |
| `Checkbox` | One binary option. | Default, checked, indeterminate only if needed. | 20–24 px visual; 44 px clickable label region. | Focus/checked/disabled/error; use native semantics. | Associated label, not color-only checkmark. |
| `FormButton` | Submits a real form. | Primary, loading, disabled. | C-primary; min 48 px for main submit. | Default/loading/success; announce submission; prevent duplicate. | No actual submit handler in design system; project-specific later. |
| `ValidationMessage` | Explains field error/help. | Help, error, success. | 12–14 px; 4–8 px gap from field. | Linked by `aria-describedby`; error uses icon/text, not color alone. | `error-ink` and state surface; actionable language. |
| `FormSuccess` | Confirms a real completed submission. | Inline, page-level. | 14 px body; 12 px inset; left rule 3 px. | Persistent enough to read; announce status. | Do not display in a static form without clearly labeled specimen context. |
| `FormError` | Explains submit failure or field issue. | Inline, summary, field. | 14 px for summary; 12–14 px for inline. | Focus error summary only when appropriate; preserve inputs. | `error-ink`, error-surface; include next step. |

## H. Feedback and disclosure components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `Modal/Dialog` | Focused, temporary task/detail. | Confirmation, media dialog. | max-width 640 px default; viewport margin 16 px; 24 px padding; overlay. | Open/close, focus trap, Escape, return focus; mobile full-height only when useful. | S-utility + shadow-overlay; prefer route/inline content if equivalent. |
| `Tooltip` | Nonessential short hint. | Short text only. | max-width 280 px; 12 px text; 8–10 px padding. | Hover/focus; touch activation documented; dismiss on Escape. | Dark stage surface or high-contrast ink; never essential content. |
| `Accordion` | Expand optional related content. | Single/multiple open. | Header target ≥44 px; 14–16 px copy; 12–16 px padding. | Open/closed/focus; native details/summary option; immediate under reduced motion. | Border/divider; no nested interactive trap. |
| `Tabs` | Switch among mutually exclusive panels. | Horizontal, wrapped only at small counts. | 44 px min tab target; 12 px mono/sans. | Keyboard arrow/home/end behavior; selected state; mobile horizontal overflow avoided. | Use only for truly peer content; otherwise links/disclosures. |
| `Dropdown/Menu` | Menu of related commands. | Action menu, native select. | Trigger 44 px; menu min width 200 px; 8 px item gaps. | Keyboard navigation, Escape, focus return, outside dismissal. | Shadow-overlay and control border; don't build custom native-like select without need. |
| `Toast` | Temporary action feedback. | Success, info, warning, error. | 320–480 px width; 12–16 px padding; 13 px body. | Live region; close control target 44 px; timeout sufficient/pausable if needed; mobile safe-area. | State colors + textual title; no color-only message. |
| `LoadingIndicator` | Communicates actual pending task. | Inline spinner, skeleton, measurable progress. | 16–24 px icon; skeleton matches content size. | Reduced motion static label; announce busy state politely. | Never show infinite spinner without explanatory timeout/error. |
| `EmptyState` | Explains no content or no matches. | First use, no results, no data. | H3 + 14–16 px copy; 24 px padding. | Optional reset action; stack on mobile. | No fabricated metric/illustration; truthful next step. |
| `ErrorState` | Explains route or content failure. | Inline, section-level, page-level. | H2/heading and body; action link/button. | Keyboard focus only when navigating into error; reload/retry clear. | Error palette and icon/label; no dead end. |

## I. Footer components

| Component | Purpose & anatomy | Variants | Dimensions / type / color / spacing / surface | States & responsive behavior | Token dependencies / use rules |
|---|---|---|---|---|---|
| `ContactCTA` | Clear way to contact owner. | Editorial closing statement, compact inline CTA. | Display or H2 + body + 1–2 actions; 48–96 px section padding. | Stacks mobile; link target ≥44 px. | Only verified contact route; no invented availability. |
| `FooterSocialLinks` | Verified external profiles. | Text list, icon+label. | 12–14 px; 10–16 px gaps; targets ≥44 px. | Wrap/stack mobile; focus/visited state. | Omit unverified profiles; local icon set only. |
| `FooterNavigation` | Secondary route links. | 2–3 grouped columns, compact list. | 12 px text; 8–12 px vertical gap. | Stack groups mobile; logical DOM order. | Navigation token roles. |
| `Copyright` | Ownership/time detail. | Text, optional year. | 12 px; 12–16 px top gap. | Wrap on mobile. | Year generated from actual runtime or confirmed publication date; no legal claims. |
| `AvailabilityIndicator` | Communicates willingness/availability when owner confirms. | Available, limited, not stated (hidden). | Label 12 px + optional 6 px dot; no pulse. | Static; text label always present. | Default omitted until owner provides truthful state. |
| `PersonalSignature` | Closing name/monogram. | Full name or secondary initials. | Full wordmark 12 px; monogram 24–40 px. | Responsive size; full name included in footer. | Do not replace accessible name with monogram alone. |

## Card and surface recipes

| Recipe | Best for | Visual language | Interaction / responsive rules |
|---|---|---|---|
| `Card/EditorialRow` | Project lists, articles, education. | No shadow; fine divider; title, metadata and excerpt form a clear row. | Whole row link only when there are no nested controls; image optional. Stacks at mobile. |
| `Card/ImageLed` | Verified projects and article covers. | Authored crop, 16:10/3:2, image first, caption/status on paper. | Hover image shift ≤2% optional; focus gives equivalent outline; no content hidden. |
| `Card/Featured` | One selected project/experiment. | Asymmetric image + text, 24–32 px padding, variable surface. | Desktop split; mobile linear and full-width. Selection is not a quality claim. |
| `Panel/Technical` | Metadata, data notes, callouts. | Ivory or subtle canvas, 1 px control/quiet border according to function, no heavy shadow. | Text-first; no unnecessary card nesting. |
| `Card/SpatialPreview` | Signature art or lab experiment. | Contained dark stage, purposeful green/lime geometry, text remains outside or solid-backed. | Lazy, pause offscreen, static SVG; mobile reduced geometry. |

## Image, graphic and 3D media contracts

- **Portrait:** only owner-provided/approved photography; 4:5 master plus 1:1/3:2 crop as needed; retain face-safe focal point; no generated person or stock identity.
- **Project cover:** 16:10 or 3:2; use actual screen, labeled concept art, or original abstract image. Never make concept art resemble verified product UI.
- **Case study hero:** 16:9 or wide 2:1 where visual information survives; caption/alt; text never embedded in raster image as the only source.
- **Article cover:** 3:2 / 16:10; preserve headline outside image.
- **Gallery:** 3:2 default, with deliberate full-width evidence images; gap 12–20 px; captions at 12–14 px.
- **Video preview:** 16:9 poster, explicit controls/caption/transcript; no autoplay audio.
- **Abstract art:** original SVG or rights-cleared authored artwork; no unrelated stock texture. Use imagery note from Phase 01.
- **Signature stage:** static SVG is baseline, WebGL optional after later prototyping; ratio is content-led, reserving space before load; no camera/pointer requirement.
- **Loading:** background/skeleton uses semantic surface; explicit width/height or `aspect-ratio`; images set `object-position` per breakpoint.
- **Overlays:** dark gradient only on verified image crops with a contrast-checked caption; include solid caption fallback.

## Icon and graphic system

- One authored SVG icon family: 1.75 px stroke on 24 px viewBox; rounded join only where the mark warrants; no mixed filled/outline packs.
- Sizes: 16 px inline metadata, 20 px default action, 24 px nav, 32 px display decoration. Hit target remains ≥44 px independently of glyph size.
- Minimum icon-to-label gap: 8 px; consistent baseline alignment; current state also has text/underline.
- Directional arrows: one consistent northeast, right, or down arrow vocabulary; pair with action text when destination/action would otherwise be unclear.
- Social icons must link to a verified service and include accessible labels; no logo-wall decoration.
- Decorative graphics: line grid 1 px, geometry in forest green; lime highlight used only on dark stage or dark ink. Section numbers use 12 px Plex Mono and are supplementary.
- No circuit-board pattern, generic code-bracket logo, or unrelated icon sources.

## Deprecation / experimental status

- **Approved foundation for Phase 03:** Direction D and the associated selected palette/type/identity roles; details and static component specimens remain reviewable and are not production components. See `../03-website-ui-ux-design/approval-record.md`.
- **Provisional candidate for review:** semantic color roles, type roles, spacing/grid profiles, editorial components, evidence status labels.
- **Experimental:** theme switch, command palette, magnetic button, floating action, WebGL scene, animated page transitions.
- **Do not implement by default:** duplicate card variants, skill meters, fake availability, unnamed icon buttons, gradient text, hover-only controls, carousel on mobile, placeholder statistics.
- **Deprecated:** no Phase 00 component has been deprecated. Future deprecation requires a migration note; the Phase 00 inventory is preserved.

## Phase 02 component QA checklist

For each final component in the later implementation phase, test: semantic name and role; keyboard order; visible focus; contrast in every state; 200% zoom and reflow; 320–390 px text wrapping; touch target; reduced motion; loading/error/empty states when applicable; no fabricated content; no layout shift; and fallback when media/WebGL is unavailable.
