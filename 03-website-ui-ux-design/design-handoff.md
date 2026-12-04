# Phase 03 — Page, Interaction & Developer Handoff

**Status:** approved-direction high-fidelity design study. The owner approved the D package for Phase 03; page copy, missing evidence, and refinements remain reviewable.  
**Not production code:** this folder contains static HTML/CSS design prototypes and documentation, not the production Next.js/React application. No backend, database, admin dashboard or functional submission/filter/search was created.

## 1. Approved foundation verified against Phase 01/02 files

- **Creative direction:** D / Hybrid Digital Signature; Swiss Editorial Futurism structure.
- **Palette:** Palette D / Mineral Signature; warm light reading surfaces, forest accent, lime only on dark stage/with dark ink.
- **Typography:** B / Instrument Serif display, Manrope interface/body, IBM Plex Mono metadata. Font specimens are local Latin subsets with OFL texts in Phase 01; verify full glyph coverage/redistribution and the required scripts before launch.
- **Identity:** HAMAYOON JAN HASSAND is primary wordmark; HJH is secondary monogram. The Phase 02 board shows studies; no elaborate logo is introduced.
- **Theme:** light reading theme; no theme switcher. Dark stage remains local to the signature artwork.
- **Signature visual:** SVG-first Signature Lattice; reduced-motion/no-WebGL fallback is the stable default. No Three.js scene built.
- **Image strategy:** authentic portrait only with owner-approved image; real project evidence only; AREA conceptual flow labeled not a screenshot.
- **Layout/motion:** editorial grid and clear reading measures; 12/8/4 conceptual grid; purposeful optional motion; touch, keyboard, reduced-motion behavior specified.
- **Component source:** Phase 00 inventory preserved; Phase 02 component gallery/catalog used as the styling reference. Component behavior in these prototypes is a visual specification, not production implementation.

**Approval record:** The owner explicitly approved these foundation choices for Phase 03 while allowing genuine usability/consistency/technical refinements. The earlier Phase 01/02 “pending” labels are historic status; this approval applies to Phase 03 and does not mean every Phase 02 implementation detail is immutable.

## 2. Route map / designed pages

| Intended route | Design artifact | Page role / page-specific system |
|---|---|---|
| `/` | `index.html` | Identity + lattice hero, verified project focus, process, interests, about, lab/journal preview and closing CTA. |
| `/work` | `work.html` | Featured AREA project, filter/search specimen, archive and no-results state. |
| `/work/[slug]` | `case-study.html` | Reusable 12-part story structure; only the project brief’s verified context is filled; remaining details are explicit owner-input fields. |
| `/expertise` | `expertise.html` | Study/interest/project-context taxonomy; technology inventory intentionally awaits owner evidence. |
| `/about` | `about.html` | Human profile, education, approach, portrait placeholder and owner-input prompts. |
| `/lab` | `lab.html` | Experimental archive language, concept art and fallback/status principles; no built experiments are claimed. |
| `/journal` | `journal.html` | Independent publication archive with feature treatment and honest empty state. |
| `/journal/[slug]` | `article.html` | Readable article template, TOC, body/figure/quote/code placeholders and share state design. |
| `/now` | `now.html` | Current focus, verified AREA context and no-dated-updates state. |
| `/resume` | `resume.html` | Screen résumé structure and print rules; no PDF or unverified credentials invented. |
| `/contact` | `contact.html` | Short form design and loading/success/error states; endpoint, email, privacy practice are not supplied. |

`hero-explorations.html` includes two desktop and mobile hero compositions. Option A is selected for consistent page application; Option B remains documented. `journeys.html` includes five audience journeys. The filenames are preview artifacts; actual route wiring happens in a later implementation phase.

## 3. Component-to-page map

| Component family | Pages using it | Notes |
|---|---|---|
| Wordmark, desktop/mobile nav, active route, résumé action | All public screens | Full name primary; mobile disclosure; no theme toggle. |
| Editorial intro, display/H1/H2, eyebrow and metadata | All | Semantic heading order, readable measures, variable line breaks. |
| Primary/secondary/text actions | Home, work, case study, About, Lab, résumé, contact | PDF download remains unavailable until a real file is supplied. |
| Project feature, editorial row, stage/status, tags | Home, work, case study, résumé, now | AREA is the only supplied current project context; additional slots are visibly placeholders. |
| Empty, loading, error, success and filtered states | Work, Lab, Journal, Contact | Specimens are labeled; they are not connected to behavior. |
| TOC, article typography, quote, figure, code placeholder | Article | Use accessible anchors; actual code/images require source material. |
| Portrait/visual figure and SignatureStage | Home, About, Work, Lab | No portrait; custom static SVG only. No external images. |
| Timeline / education item / focus taxonomy | About, résumé, expertise, now | Unknown dates, tools, experience and credentials are omitted/flagged. |
| Contact form / validation / privacy note | Contact | No actual submission, storage, privacy policy or service is configured. |
| Footer links and contact CTA | All | No social handles, email address or availability claim invented. |

## 4. Interaction specifications

| Element | Desktop | Mobile | Keyboard / reduced motion |
|---|---|---|---|
| Main navigation | Inline routes with thin active underline; résumé action at right. | Native `<details>` disclosure; full-width route list. | Summary is keyboard operable; production version must expose expanded state and close/return focus appropriately. No transition needed. |
| Hero lattice | Static linework in a bounded dark stage; optionally enhance in a later phase. | Smaller/simplified vector below key copy/actions. | Static SVG is baseline for all, including reduced motion/no WebGL. No cursor-follow requirement. |
| Project card | Title/stage visible; optional image hover shift under 2%. | Stack and keep visible stage/description. | Whole-card link only if no nested controls; focus outline equals hover cue. |
| Filters/search | Visible filter group + labeled search; result count should update when implemented. | Wrap filters, search field full width. | Buttons expose selected state; keyboard reset and no-results text needed. Current specimen is static. |
| Article TOC | Side or top list of in-page links. | Collapsible disclosure. | Native anchors; current-section tracking optional and should not move focus unexpectedly. |
| Contact form | Labels above fields; inline help/validation; clear submit state. | Full-width fields/actions. | Associated errors, preserved input and live status; no real send in prototype. |
| Back to top | Optional text link after long content. | Footer link or unobtrusive control. | Appears only when needed; focus and reduced-motion-safe scroll behavior. Not shown as floating UI. |
| Theme switcher | Omitted. | Omitted. | One light reading theme is the approved foundation; dark stage is not a global theme. |

## 5. Responsive rules

- Breakpoints align with Phase 02: <480, 480–767, 768–1023, 1024–1279, 1280–1599, 1600+.
- Desktop uses 12-column editorial grid, asymmetric spans and wide artwork. Keep body copy at ~68ch.
- Tablet reduces column span/gap and stacks before text becomes cramped. The featured project maintains text-first order.
- Mobile: 4-column grid reference; nav becomes disclosure; hero title and context precede CTA; lattice becomes a compact static illustration; cards stack; forms and filters become full width where useful; article measure remains comfortable.
- No essential content is hidden to fit mobile. No horizontal overflow is intended. `prototype.css` contains responsive rules so a viewer can resize the actual designs.
- Small-screen content should be reviewed at 320/360/390 px; this visual pass has not been run on physical devices.

## 6. Asset and owner-content requirements

| Needed from owner | Needed for | Current treatment |
|---|---|---|
| Authentic portrait and explicit web/social permission | About, optional homepage, résumé/social share | Labeled silhouette/frame, no face depicted. |
| Full project inventory, exact names, stage, role, dates | Work archive / case studies | AREA only, with other slots marked. |
| AREA current feature list, scope, architecture, stack, contribution | Case-study sections | Concept overview only; every unknown section marked as owner input. |
| Verified screenshots, diagrams, prototypes, result evidence | Project pages and share images | Original concept diagrams labeled non-product. No fake screenshots. |
| Technology inventory with actual project/course use | Expertise and résumé | Interest categories only; technology chips remain unpopulated. |
| Employment, certifications, coursework, languages and dates | Résumé/About | Omitted or marked for confirmation. |
| Résumé PDF (final, permission-to-share) | Download action | Action points to résumé info page; PDF button visually disabled/spec-only. |
| Email, social URLs, collaboration availability | Contact/footer | No guessed contact details or profiles. |
| Article drafts, dates, sources, reading-time content | Journal/article | Honest empty/archive and article-template states. |
| Form provider, retention, privacy policy and success behavior | Contact | Form is a static design; privacy copy is clearly a proposal. |

## 7. Developer handoff notes for future phase

- Treat HTML pages as static design specimens, not a component implementation or production route map.
- Reuse Phase 02 semantic tokens and Phase 00 component inventory; do not copy the prototype into Next.js as-is.
- Build content-first server-rendered markup and keep the signature enhancement isolated/lazy. Prefer SVG fallback before any WebGL.
- Candidate stack from brief is Next.js + React + TypeScript + Tailwind; use Motion/GSAP only for scoped motion and Three.js/R3F only after a measured prototype. No dependency choice or package setup is made here.
- Optimize real assets (responsive sizes, modern formats, intrinsic dimensions); no third-party image/font resources are loaded by preview.
- For 3D later: cap DPR, modest geometry/light count, no unnecessary postprocessing, pause offscreen, honor reduced motion and test ordinary smartphones / owner’s i7 8th-gen 16 GB laptop.
- Choose accessible primitives for menu, dialog, filter, tabs, form and TOC; write keyboard behavior tests. The design previews do not assert their production semantics have been validated.
- Print résumé separately and test A4/Letter only after final data and PDF source exist.

## 8. Quality review against supplied weights

**Designer self-review of the design set, not user testing or accessibility certification.**

| Criterion | Weight | Score | Rationale |
|---|---:|---:|---|
| Visual originality and memorability | 20% | 17/20 | Original lattice + editorial system; real image/project evidence is still sparse. |
| Overall aesthetic quality | 15% | 13/15 | Coherent art direction across pages; board-only review, no owner feedback yet. |
| Typography and editorial composition | 15% | 14/15 | Selected typography and reading measure are consistently applied. |
| User experience and navigation | 15% | 12/15 | Five journeys and page-specific next actions; filters/form are not interactive. |
| Consistency with approved design system | 10% | 10/10 | Uses the owner-approved Phase 03 foundation and component vocabulary. |
| Responsive quality | 10% | 8/10 | Responsive CSS and mobile compositions included; no physical-device validation. |
| Content hierarchy and storytelling | 5% | 4/5 | Page narrative is mapped; project and article content are mostly placeholders. |
| Accessibility | 5% | 4/5 | Focus, semantic intent, contrast and reduced motion considered; no AT audit. |
| Technical feasibility | 5% | 4/5 | Progressive enhancement and static fallback; no performance implementation test. |
| **Total** | **100%** | **86/100** | High-fidelity design study ready for owner review; some details require content and real-device validation. |

## 9. Remaining decisions / next gate

- Review copy tone and select or revise headline; all copy is a proposal except verified identity/status context.
- Supply project details and content to replace placeholders.
- Supply portrait, résumé file, contact address, social URLs and real article/experiment content.
- Confirm exact control interactions, form privacy/service and filter/search behavior before implementation.
- Approve Phase 03 page designs before Phase 04 implementation. No production code has been written.
