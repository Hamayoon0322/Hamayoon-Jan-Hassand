# DIGITAL SIGNATURE — Creative Resource Library

**Owner:** Hamayoon Jan Hassand  
**Research snapshot:** 1 December 2026  
**Status:** Research baseline for approval — **not** an approved visual direction  
**Workspace inspection:** `/home/user` contained no existing project files, design system, components, or prior research. Nothing was overwritten.  
**Scope note:** This document curates a practical starting ecosystem, not a claim that every linked service, plan, and individual asset has been exhaustively audited. Any item marked **verify before use** is not approved for production until its current terms are checked.

---

## 1. Creative strategy

The project direction to explore is **Editorial Futurism**: editorial structure, a human and authentic personal voice, a restrained technical atmosphere, custom typography and graphics, and one original interactive visual. The final identity is intentionally left open until the visual research and design phases.

### Four working pillars

1. **Expressive typography:** hierarchy and composition first; motion only where it clarifies or adds character.
2. **Fluid motion:** deliberate, restrained transitions; no scroll hijacking; reduced-motion alternative for nonessential animation.
3. **Interactive depth:** a bespoke, isolated 3D/WebGL feature that can be removed or replaced without impairing content.
4. **Cohesive art direction:** type, color, image treatment, lighting, texture, and component behavior must be chosen as one system.

### Guardrails

- Do not copy the layout, identity, code, artwork, or interaction of any reference site.
- Do not use stock imagery to imply that it depicts Hamayoon or an actual project.
- Do not present invented screenshots, results, credentials, or project outcomes as factual.
- Prefer original work for the signature visual; third-party assets are supporting material only.
- Keep a working attribution and license record even when credit is optional.
- Treat accessibility, loading cost, mobile behavior, and truthful content as part of art direction.

---

## 2. Approved Creative Resources

**No visual direction or third-party asset is approved yet.** The following are approved as *research and implementation candidates*, subject to the conditions noted. A candidate being listed does not approve a particular font file, image, model, code snippet, template, or community submission.

### Recommended starter toolkit

| Need | Candidate | Why it fits | Cost / account | Rights / condition | Priority |
|---|---|---|---|---|---|
| Visual precedent | [Awwwards](https://www.awwwards.com/), [Godly](https://godly.website/), [SiteInspire](https://www.siteinspire.com/) | Different lenses: polished award work, expressive/motion-led work, and searchable visual references. Use as inspiration only. | Browsing and account requirements vary; check current site. No paid membership is required for the research method. | Do not reuse submitted site assets or code without permission. | High |
| UI evidence | [Figma Community](https://www.figma.com/community/), [shadcn/ui](https://ui.shadcn.com/docs), [Radix](https://www.radix-ui.com/), [React Aria](https://react-spectrum.adobe.com/react-aria/) | Community examples for pattern discovery; shadcn for adaptable code; Radix/React Aria for behavior/accessibility foundations. | Community and open documentation; current account/plan details vary. | Figma says free Community files default to CC BY 4.0, but creators may add terms; check each file and provide attribution when required. Do not ship an unreviewed template. | High |
| Type exploration | [Google Fonts](https://fonts.google.com/), [Fontshare](https://www.fontshare.com/), [Typewolf](https://www.typewolf.com/) | Broad, self-hostable and editorial type exploration. Use Typewolf for pairing references, not as a font license. | Google Fonts is free; Fontshare presents a free catalogue; foundry and service conditions can differ. | Download and retain the exact family’s license file. Fontshare may use its own license as well as open licenses; check each family. | Critical |
| Color exploration | [Adobe Color](https://color.adobe.com/), [Coolors](https://coolors.co/), [Radix Colors](https://www.radix-ui.com/colors), [Realtime Colors](https://www.realtimecolors.com/) | Generate, compare, and test themes; Radix is useful as a structured UI scale reference. | Free/freemium details change; check official plan pages before relying on paid features. | A palette is not a complete accessible system. Test actual text, states, and surfaces for contrast. | High |
| Photography | Original portrait/project images first; [Unsplash](https://unsplash.com/license) or [Pexels](https://www.pexels.com/license/) only as supporting material | Editorial, architectural, and abstract references can inform image direction without pretending to be personal evidence. | Free libraries; account requirements vary. | Unsplash permits commercial and noncommercial use without required attribution, with restrictions including selling images without significant modification and competing image services. Pexels permits free use without required attribution but bars unaltered resale, redistribution to stock platforms, trademark use, and false endorsement. Check identifiable-person / property considerations. | Medium |
| 3D materials | [Poly Haven](https://polyhaven.com/license), [ambientCG](https://ambientcg.com/) | Useful for PBR look development, if a realistic material is genuinely needed. | Free; no registration requirement is asserted here. | Poly Haven confirms its assets are CC0, including commercial use and redistribution; attribution is optional. Keep a source record anyway. Check ambientCG’s current license page per asset. | High |
| 3D authoring | [Blender](https://www.blender.org/about/license/), [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Drei](https://drei.docs.pmnd.rs/) | Blender for creating original artwork; Three.js/R3F for browser rendering; Drei only if its helpers solve a real need. | Blender and the 3D web libraries are open-source/documentation-first; hosting and any paid services are separate. | Blender’s GPL applies to the software, while Blender states artwork created with it is the creator’s property. Check licenses for every model, texture, shader, and library version. | Critical |
| Motion | [Motion](https://motion.dev/docs/react), [GSAP](https://gsap.com/pricing/), CSS transitions | One React-first motion system plus CSS is likely enough; GSAP only if a specific timeline/scroll sequence warrants it. | Motion is open-source with optional paid Motion+; GSAP currently states the full library is free. Recheck before implementation. | Follow each package’s repository license and usage terms; preserve notices as required. Avoid installing both until the design requires both. | High |
| Icons | [Lucide](https://lucide.dev/) **or** [Phosphor](https://phosphoricons.com/) | Choose one family after visual direction approval; use custom SVGs for identity-specific marks. | Open libraries; verify current package license and registration requirements. | Do not combine icon styles casually. Check package-level license for the version installed. | Medium |
| A11y and performance | [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility), [web.dev Web Vitals](https://web.dev/articles/vitals) | Normative accessibility reference plus practical browser and performance guidance. | Free; no account required to read. | Use WCAG 2.2 AA as the project target; test with keyboard, assistive technology, reduced-motion settings, and real devices. | Critical |
| Implementation documentation | [Next.js](https://nextjs.org/docs), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/docs/), [Tailwind](https://tailwindcss.com/docs), [MDN](https://developer.mozilla.org/) | Primary references for the chosen stack and platform behavior. | Free docs; no account required to read. | Follow version-matched docs and each dependency’s license. Prefer primary documentation over copied snippets. | Critical |

---

## 3. Curated resource directory

The rubric is a 1–10 fit score for **this project**, not a universal product rating. Licensing clarity is scored conservatively if terms are asset-by-asset or have not yet been confirmed. Pricing and account rules can change; the official page is the authority.

### 3.1 Galleries and design inspiration

| Resource | What it offers / project use | Access and caveats | Fit /10 | Decision |
|---|---|---|---:|---|
| [Awwwards](https://www.awwwards.com/) | Award and nominee archive; useful for motion craft, art direction, technical references. | Gallery access and paid memberships may change. The award bias can favor elaborate marketing sites; study hierarchy and craft, not spectacle alone. | 8 | Research |
| [CSS Design Awards](https://www.cssdesignawards.com/) | Curated digital experiences and awards; useful for interaction and visual precedent. | Verify current account, paid features, and terms on the site. | 7 | Research |
| [FWA](https://thefwa.com/) | Experimental and technically ambitious web work. | Use selectively; novelty can outweigh clarity in some examples. Verify current access terms. | 7 | Research |
| [Godly](https://godly.website/) | Expressive web curation, particularly useful for typography and motion references. | Inspiration only; do not treat featured assets as reusable. Current access/pricing not audited. | 8 | Research |
| [SiteInspire](https://www.siteinspire.com/) | Searchable visual references by style/category; useful for restrained layouts and page structures. | Gallery, not a production component library. Verify current account requirements. | 8 | Research |
| [Minimal Gallery](https://minimal.gallery/) | Minimal web design references; useful counterweight to maximal motion-led work. | Inspiration only; current access terms not audited. | 7 | Research |
| [One Page Love](https://onepagelove.com/) / [Lapa Ninja](https://www.lapa.ninja/) | Landing page patterns and page composition. | Better for component/layout studies than multi-page information architecture; terms vary for downloadable resources. | 7 | Research |
| [Behance](https://www.behance.net/) / [Dribbble](https://dribbble.com/) | Broad creative projects, branding, interface and visual explorations. | Community work quality varies; mockups may not represent shipped behavior. Use as visual inspiration, not verified implementation. | 6 | Research |

**Comparable references to actively collect:** personal developer portfolios with candid project context; editorial technology essays; experimental but accessible studio sites; dark and light work; and portfolios whose first screen explains the person’s direction without relying on animation. Save page URL, date, screenshots/notes, observed interaction, and what principle (not exact styling) is transferable.

### 3.2 UI/UX and component resources

| Resource | Classification | Best use | Caveats / terms | Fit |
|---|---|---|---|---:|
| [Mobbin](https://mobbin.com/) | Pattern reference | Product navigation, flows, mobile patterns. | Product access and pricing are plan-dependent; verify before subscribing. Not an asset license. | 7 |
| [Refero](https://refero.design/) | Pattern reference | Web/product interface references. | Verify current access and any use restrictions. | 6 |
| [Page Flows](https://pageflows.com/) | Pattern reference | Flow sequences, onboarding, forms and interactions. | May require paid access for deeper library; current plan not verified. | 7 |
| [Figma Community](https://www.figma.com/community/) | Design references / editable files | Layout and component study, prototyping. | Figma’s licensing article says free files are default CC BY 4.0, but creators can add license terms. Attribute and inspect each file. Not a blanket license for bundled photos/fonts. | 7 |
| [shadcn/ui](https://ui.shadcn.com/docs) | Copy-in component source | Adapt a small number of accessible, code-owned interface pieces if they fit the custom system. | The project describes itself as a code distribution platform, not a conventional component dependency. Review generated code and component-specific license. Avoid using its default look wholesale. | 8 |
| [Radix UI](https://www.radix-ui.com/) | Accessible component foundation | Dialogs, menus, tabs, popovers and other behavior primitives, styled by our system. | Adds dependency and behavior surface; implement only needed primitives. | 9 |
| [React Aria](https://react-spectrum.adobe.com/react-aria/) | Accessible component foundation | Complex interaction patterns and accessibility/i18n behavior. | More API surface than simple portfolio interactions may require. Select only if needs justify it. | 8 |
| [Aceternity UI](https://ui.aceternity.com/), [Magic UI](https://magicui.design/), [21st.dev](https://21st.dev/) | Component inspiration / code examples | Explore individual interaction ideas. | Check exact component source, license, accessibility and dependencies; many effects need significant redesign and performance review. Not approved as a visual system. | 5 |
| [Untitled UI](https://www.untitledui.com/) | Design system / UI kit | Pattern study and possible paid design reference. | Product license and price depend on current plan; do not assume a purchased kit grants rights to redistribute source or use its assets without limits. | 5 |

**Component rule:** choose one accessibility foundation for a behavior; keep visual components homegrown and aligned to the approved design system. For simple controls, semantic HTML and CSS may be enough.

### 3.3 Typography

Sources: [Google Fonts](https://fonts.google.com/), [Fontshare](https://www.fontshare.com/), [Font Squirrel](https://www.fontsquirrel.com/), [Velvetyne](https://velvetyne.fr/), [Collletttivo](https://www.collletttivo.it/), [Pangram Pangram](https://pangrampangram.com/), [Adobe Fonts](https://fonts.adobe.com/), [Typewolf](https://www.typewolf.com/), and [Fontpair](https://www.fontpair.co/).

| Source | Offers / use | Cost and rights approach | Limitation |
|---|---|---|---|
| Google Fonts | Browse and download or serve web fonts; first stop for locally hosted candidates. | Free; check and retain the exact family license (commonly OFL or Apache, but verify family metadata). | Familiar families can feel generic if composition is not distinctive. |
| Fontshare | Curated contemporary foundry fonts for testing. | Free catalogue; individual families can be under ITF Free Font License or another license. Read the exact EULA before embedding, modifying, or redistributing. | Do not assume all families have identical terms. |
| Velvetyne / Collletttivo | Independent and experimental type. | Each family has its own published license/conditions; verify before production. | Experimental forms may be less suitable for long body text or multilingual coverage. |
| Pangram Pangram / Adobe Fonts | Premium editorial options and broad professional libraries. | Paid/plan-based licensing may apply; confirm web embedding, domain and post-subscription terms before selecting. | Avoid introducing subscription dependence without a compelling design reason. |
| Typewolf / Fontpair | Pairing examples and typographic commentary. | Reference resource; not the typeface license. | Pairing suggestion is a starting point, not an art-direction decision. |

#### Five test pairings (candidates, not selections)

| Pair | Display | Body / interface | Character and test | Weights / axes to test |
|---|---|---|---|---|
| A — Editorial technical | Instrument Serif | Manrope | Human editorial display against a clean, contemporary sans. Test a large, two-line hero and long case-study paragraphs. | Display regular/italic; body 400, 500, 600. |
| B — Geometric precision | Space Grotesk | Inter | Compact technical geometry and highly legible UI body. Watch for over-familiarity; differentiate through scale and spacing. | Display 500–700; body 400–600. |
| C — Quiet contemporary | Sora | IBM Plex Sans | Structured display with a more utilitarian text voice; test technical labels and multilingual text. | Sora 400–700; Plex 400–600. |
| D — Expressive contrast | DM Sans | Instrument Serif | Friendly neutral UI with a pronounced literary display voice; use serif sparingly for emotional emphasis. | DM Sans 400–600; serif regular/italic. |
| E — Systemic / engineering | Geist Sans | Geist Mono | A unified family system for UI, technical metadata and code-like details; typographic hierarchy must come from scale and rhythm. | Sans 400–700; Mono 400–500. |

**Testing protocol:** render the actual headline “Building meaningful digital experiences” alongside a long AREA project title, one paragraph, navigation labels, metadata, and technical terms. Test at 360, 390, 768, 1280, and 1440 px. Check punctuation, numerals, italic behavior, line breaks, glyph coverage, variable-axis availability, file size, and self-hosting terms. A rendered HTML board is provided separately; fonts are named but not remotely loaded in the offline preview.

### 3.4 Color and token exploration

Tools: [Adobe Color](https://color.adobe.com/), [Coolors](https://coolors.co/), [Realtime Colors](https://www.realtimecolors.com/), [Huemint](https://huemint.com/), [Happy Hues](https://www.happyhues.co/), [Color Hunt](https://colorhunt.co/), [Radix Colors](https://www.radix-ui.com/colors), and [Open Color](https://yeun.github.io/open-color/).

All palettes below are **starting hypotheses**, not approved brand colors. Hex values in the visual board are original proposed swatches, not copied from a resource website. Verify text/background pairs with a contrast checker and test them with the chosen typography, portraits, project evidence and 3D lighting.

| Palette study | Base / surface | Text | Accent | Intended mood / caution |
|---|---|---|---|---|
| 01 — Ink / signal | `#101112` / `#1B1D1F` | `#F2F0EB` | `#D7FF64` | Editorial technology with one sharp signal color; avoid fluorescent overload. |
| 02 — Paper / graphite | `#F3F0E8` / `#E8E4DA` | `#17191B` | `#315C55` | Human, archival, grounded; test warm-paper readability and color identity. |
| 03 — Midnight / cobalt | `#0B1020` / `#151D33` | `#F4F5F7` | `#7AA7FF` | Spatial and precise; ensure links are distinguished beyond color alone. |
| 04 — Chalk / oxblood | `#F7F4F0` / `#EDE8E1` | `#24201F` | `#7D3035` | Literary and personal; red should not carry error/success meaning by itself. |
| 05 — Carbon / mineral | `#161918` / `#222825` | `#E9EEE9` | `#91B5A0` | Quiet, organic technical mood; check low-contrast gray text and 3D visibility. |

**Token system to build after approval:** `canvas`, `surface-1`, `surface-2`, `text-primary`, `text-secondary`, `border-subtle`, `accent`, `accent-contrast`, `focus-ring`, `success`, `warning`, `error`, plus corresponding light/dark values. Avoid using accent as decoration everywhere. Validate WCAG contrast in normal, hover, focus, disabled, and form-error states.

### 3.5 Photography, imagery, visual assets

| Source | What it offers / use | License and limitations | Decision |
|---|---|---|---|
| [Unsplash](https://unsplash.com/license) | Photo reference or occasional atmospheric support. | Official license allows free commercial/noncommercial use without required credit; prohibits selling images without significant modification and compiling images to replicate a competing service. Subject/property rights are separate. | Secondary only; retain photographer and asset record. |
| [Pexels](https://www.pexels.com/license/) | Free photos and video; possible editorial/texture references. | Official terms allow free use without required attribution but prohibit unaltered resale, redistribution to stock/wallpaper platforms, trademark use, and implied endorsement; additional restrictions apply to identifiable people. | Secondary only; retain source and check likeness/property concerns. |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Historically relevant, public-domain or openly licensed assets. | License differs per file; attribution/share-alike may apply; check source page and metadata. | Use only with an asset-level audit. |
| [NASA Image and Video Library](https://images.nasa.gov/) | Scientific and space imagery/reference. | Rights and restrictions depend on the material and NASA policies; check each item, logos, third-party credits, and identifiable people. | Research/reference; not an automatic blanket license. |
| Adobe Stock / Freepik | Paid and freemium stock/illustrations. | License depends on plan, content type, attribution and redistribution limits; verify before download/use. | No subscription recommended unless a genuine asset gap remains. |

**Image strategy by page:**

- **Home:** typography and original signature artwork first; portrait only if a real, approved portrait is supplied.
- **About:** authentic portrait or candid working image, never a stock stand-in.
- **Work/case study:** real screenshots, diagrams, code/architecture visuals, and clearly labeled concept illustrations.
- **Lab:** original renders, browser captures, shader stills or videos.
- **Journal:** primarily typographic cover treatment; article images only where they aid comprehension.
- **Social preview:** custom typographic composition; do not rely on a random stock image.

### 3.6 3D / WebGL / shader resources

| Resource | What it offers / role | Cost / license | Strength / limitation | Fit |
|---|---|---|---|---:|
| [Three.js](https://threejs.org/) | Browser 3D renderer, materials, cameras, geometries, shaders, loaders and examples. | Open-source library; verify current repository license for the installed version and all addons. | Flexible and mature; custom rendering can consume GPU/bandwidth and requires engineering skill. | 9 |
| [React Three Fiber](https://r3f.docs.pmnd.rs/) | React renderer for Three.js. | Open-source project; verify exact package/repo license. | Integrates with React component lifecycles; easy to overbuild or leave a large client bundle. | 8 |
| [Drei](https://drei.docs.pmnd.rs/) | Optional reusable helpers for R3F. | Verify exact license and dependency footprint. | Speeds up common work; only install helpers used in the final scene. | 7 |
| [Blender](https://www.blender.org/about/license/) | Original modeling, sculpting, material and rendering work. | Software is GPL; Blender says artwork made with it is the creator’s property. No account required for the software. | High creative control; heavy scenes and exports need optimization. | 9 |
| [Poly Haven](https://polyhaven.com/license) | HDRIs, textures and 3D models. | Official assets are CC0; attribution not required. | Clear asset rights and useful PBR materials; still optimize dimensions and only use assets with a real purpose. | 8 |
| [ambientCG](https://ambientcg.com/) | PBR materials and textures. | Check official CC0/license page per asset before approval. | Broad material reference; large maps should not be sent to mobile unnecessarily. | 7 |
| [Sketchfab](https://sketchfab.com/) | Searchable models and viewer references. | Each model has its own terms/license; no model is approved without its individual page and downloadable license. | Variety and real-time preview; licensing, quality, and polygon counts vary substantially. | 6 |
| [Spline](https://spline.design/) | Visual scene authoring and interactive embeds. | Freemium/paid details and export/embed licensing vary; verify current official plan and output conditions. | Fast visual prototyping; hosted embeds, branding, export restrictions and payload can be tradeoffs. | 6 |
| [Shadertoy](https://www.shadertoy.com/), [The Book of Shaders](https://thebookofshaders.com/), [GLSL Sandbox](https://glslsandbox.com/) | Shader discovery, learning and experimentation. | Code rights vary by author/site terms; do not copy shader code into production until its license is checked. | Excellent idea/learning sources; examples may be expensive or not mobile-ready. | 8 |
| [Codrops](https://tympanus.net/codrops/) | Tutorials and creative implementation demos. | Article/demo code may have individual terms; check source and dependencies. | Strong implementation patterns; adapt for accessibility and device support. | 7 |

#### Eight original signature visual concept directions

These are concept seeds, not completed artwork. Score uses **originality / relevance / impact / interaction / mobile / performance / complexity** (1–10; higher is better except complexity, where a high number means harder).

| # | Concept | Visual metaphor and interaction | Scores | Recommendation |
|---:|---|---|---|---|
| 1 | **Signature Lattice** | A hand-designed spatial lattice assembled from short line/plane segments; pointer shifts light and parallax, revealing order through movement. | 8 / 9 / 8 / 7 / 8 / 8 / 5 | **Primary direction to prototype.** Distinctive if based on original geometry and ties engineering structure to a personal signature. |
| 2 | **Typographic Instrument** | Custom monogram/letterform extruded or sliced into planes; light reveals its dimensional construction. | 9 / 10 / 9 / 6 / 8 / 8 / 6 | Strong alternate; requires a custom monogram and careful legibility. |
| 3 | **Living Blueprint** | A layered technical drawing that assembles into a spatial object on scroll; reduced-motion state is a static annotated drawing. | 8 / 9 / 8 / 8 / 8 / 7 / 7 | Excellent narrative alignment; watch complexity and avoid a fake terminal aesthetic. |
| 4 | **Signal Field** | A field of sparse points/lines responds gently to pointer proximity, forming a calm wave or connection map. | 7 / 8 / 7 / 8 / 9 / 7 / 6 | Mobile-friendly if particle count stays low; avoid generic particle effects. |
| 5 | **Folded Thought** | A paper-like surface unfolds into a digital structure, connecting study, requirements and implementation. | 8 / 8 / 8 / 7 / 7 / 7 / 7 | Good editorial metaphor; shader/mesh and touch behavior need testing. |
| 6 | **Constraint Sculpture** | A procedural form morphs only within visible constraints, expressing requirements engineering and controlled experimentation. | 9 / 9 / 9 / 8 / 7 / 6 / 9 | Most ambitious; reserve for later if performance and build time permit. |
| 7 | **Light Archive** | A stack of translucent planes/cards with subtle depth and selective illumination, hinting at research and evolving work. | 7 / 8 / 7 / 6 / 9 / 8 / 5 | Lowest risk; keep it abstract and not a literal portfolio carousel. |
| 8 | **Ink-to-Structure** | A drawn line grows into a clean spatial construction; linework can serve as the non-WebGL fallback. | 8 / 9 / 8 / 8 / 9 / 8 / 6 | **Recommended fallback family**: still expressive when rendered as SVG/CSS and reduces to static art without WebGL. |

**Provisional selection for review:** Prototype **Signature Lattice** as the primary WebGL exploration; prepare **Ink-to-Structure** as a lightweight SVG/CSS/static fallback. This is a research recommendation, not final approval. Use a single canvas, cap DPR, pause when offscreen, use reduced-motion behavior, lazy-load after primary content, and never make navigation dependent on it.

### 3.7 Motion and interaction

| Resource | Offers / use | Cost / license status | Caveat | Fit |
|---|---|---|---|---:|
| [Motion](https://motion.dev/docs/react) | React transitions, gestures, layout and scroll APIs. | Docs say Motion for React; Motion+ is optional. Verify package license in the chosen release. | A good likely default for UI motion; avoid animating every element. | 9 |
| [GSAP](https://gsap.com/pricing/) | Timeline and sequencing toolkit, including ScrollTrigger. | Official pricing currently says the full GSAP library is free; check its current license/terms before adoption. | Powerful; avoid duplicate animation abstractions and excessive scroll effects. | 8 |
| CSS transitions/keyframes | Hover, focus, simple reveals and state feedback. | Native browser technology. | Best low-dependency choice for simple effects; honor reduced motion. | 10 |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scrolling helper. | Check current license and whether it is truly needed. | Smooth scrolling can harm expected browser behavior/accessibility; not recommended by default. | 4 |
| [Rive](https://rive.app/) / [LottieFiles](https://lottiefiles.com/) | Interactive/serialized animation tools and assets. | Plan, export, runtime, and asset licenses vary; verify each. | Introduces runtime or hosted-asset considerations; only for a defined use case. | 5 |
| [Theatre.js](https://www.theatrejs.com/) / [CodePen](https://codepen.io/) | Timeline authoring and examples. | Per-project/example license and terms vary; verify before reuse. | Research/prototyping rather than default production dependency. | 6 |

**Motion tokens to define later:** fast feedback 120–180 ms; standard UI transition 180–280 ms; deliberate section transition 350–650 ms; one easing family for entrances and a separate responsive ease for interaction. These are starting values to test, not a requirement to animate every state. Under `prefers-reduced-motion: reduce`, remove or replace nonessential spatial movement, preserve all information and controls, and avoid automatic large-area movement.

### 3.8 Icons, illustrations and graphic systems

| Resource | Use | License / decision | Fit |
|---|---|---|---:|
| [Lucide](https://lucide.dev/) | Restrained interface icons. | Candidate; verify package license and preserve notices for actual installed version. | 8 |
| [Phosphor](https://phosphoricons.com/) | Broader icon vocabulary and multiple visual weights. | Candidate; verify package license. Use instead of—not alongside—another set. | 8 |
| [Iconoir](https://iconoir.com/), [Tabler](https://tabler.io/icons), [Heroicons](https://heroicons.com/) | Alternatives for comparison. | Check current project/package license and attribution terms. | 6 |
| [SVG Repo](https://www.svgrepo.com/) | Searchable SVG discovery. | License varies by item; asset-level verification required. | 4 |
| [unDraw](https://undraw.co/illustrations), [Storyset](https://storyset.com/), [Blush](https://blush.design/) | Illustration systems and configurable artwork. | Terms and attribution may vary by service and output; check before commercial use. | 4 |

**Recommendation:** Begin with one minimal icon set and custom SVGs for the monogram, section marks, project diagrams, and signature artwork. Avoid decorative icon overload.

### 3.9 Backgrounds, textures and patterns

| Resource | Use | Approval approach |
|---|---|---|
| [Haikei](https://haikei.app/), [BGJar](https://bgjar.com/), [SVG Backgrounds](https://www.svgbackgrounds.com/) | Generate SVG patterns for quick exploration. | Verify generator’s asset terms. Prefer adapting the idea into authored SVG/CSS, not relying on generic patterns everywhere. |
| [Mesh Gradients](https://meshgradient.com/), [MagicPattern](https://www.magicpattern.design/) | Explore gradient/pattern concepts. | Check export, attribution, and commercial terms per tool/plan. Keep final layers lightweight. |
| [Grainy Gradient](https://grainy-gradients.vercel.app/), [Transparent Textures](https://www.transparenttextures.com/) | Texture/grain experiments. | Verify exact asset license and rendering cost. CSS noise or a tiny self-authored overlay may be preferable. |
| Poly Haven / ambientCG | 3D surface textures. | Use only where a 3D material needs them; follow the per-source license notes above. |

### 3.10 Frontend, design and technical references

| Resource | Project use | Cost / implementation note |
|---|---|---|
| [Next.js docs](https://nextjs.org/docs) | Routing, rendering, metadata, image/font optimization and deployment. | Official docs, free. Match documentation to the installed version. |
| [React docs](https://react.dev/) / [TypeScript docs](https://www.typescriptlang.org/docs/) | Component and type-system decisions. | Official docs, free. |
| [Tailwind docs](https://tailwindcss.com/docs) | Utility styling and token integration. | Official docs, free. Do not let utility classes replace a design system or become a pile of inconsistent one-offs. |
| [MDN](https://developer.mozilla.org/) | HTML, CSS, browser APIs, media queries, responsive and reduced-motion behavior. | Free reference; test real target browsers. |
| [Vercel docs](https://vercel.com/docs) | Deployment/reference if selected later. | Product features/price depend on plan; do not choose hosting before backend/deployment planning. |
| [Figma](https://www.figma.com/) | Design studies, visual boards, interaction prototypes. | Free/paid plans may change; Community assets have separate licensing. Use only if this tool fits the user’s available workflow. |
| [Blender](https://www.blender.org/) | Original 3D asset production. | Free software; see license section. Keep project scene and exported web model optimized. |

---

## 4. Evaluation matrix

Scores are curated judgments (1–10), not claims made by vendors. **Cost** measures value of free access; **license** measures clarity for the intended use after checking official terms. Weighted fit emphasizes creative relevance and reliability.

| Resource | Visual | Originality | Credibility | Ease | Free value | License clarity | Tech fit | Performance fit | Project relevance | Longevity | Weighted fit /10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Awwwards | 9 | 8 | 9 | 8 | 8 | 5 | 7 | 5 | 8 | 8 | 7.6 |
| Godly | 9 | 9 | 7 | 8 | 8 | 5 | 6 | 5 | 8 | 7 | 7.4 |
| SiteInspire | 8 | 7 | 8 | 8 | 8 | 5 | 7 | 8 | 8 | 8 | 7.6 |
| Figma Community | 8 | 7 | 7 | 8 | 8 | 6 | 7 | 8 | 7 | 7 | 7.3 |
| Radix UI | 6 | 5 | 9 | 7 | 9 | 8 | 9 | 9 | 8 | 9 | 7.9 |
| React Aria | 5 | 5 | 9 | 6 | 9 | 8 | 8 | 9 | 8 | 9 | 7.5 |
| Google Fonts | 8 | 7 | 9 | 9 | 10 | 8* | 9 | 8 | 9 | 9 | 8.5 |
| Fontshare | 9 | 8 | 8 | 8 | 9 | 6* | 8 | 8 | 8 | 8 | 8.0 |
| Radix Colors | 7 | 6 | 9 | 8 | 9 | 8 | 9 | 9 | 8 | 9 | 8.1 |
| Unsplash | 8 | 6 | 8 | 9 | 9 | 7 | 8 | 6 | 6 | 8 | 7.5 |
| Poly Haven | 8 | 8 | 8 | 7 | 10 | 10 | 9 | 6 | 8 | 9 | 8.3 |
| Blender | 9 | 9 | 9 | 6 | 10 | 9 | 8 | 6 | 9 | 9 | 8.4 |
| Three.js | 9 | 9 | 9 | 5 | 10 | 8* | 10 | 6 | 10 | 9 | 8.5 |
| Motion | 8 | 7 | 8 | 8 | 9 | 8* | 9 | 8 | 8 | 8 | 8.1 |
| GSAP | 9 | 9 | 9 | 6 | 10 | 7* | 9 | 7 | 9 | 9 | 8.3 |
| WCAG / MDN / web.dev | 6 | 5 | 10 | 7 | 10 | 10 | 10 | 10 | 10 | 10 | 8.6 |

`*` Confirm the exact license/version and preserve the notice before implementation. Resource fit scores are a working shortlist; revisit when the visual direction is approved.

### Best picks by role

- **Best overall gallery mix:** Awwwards + Godly + SiteInspire (each answers a different question).
- **Best free type starting point:** Google Fonts, with Fontshare for distinct display candidates after license review.
- **Best accessibility foundation:** semantic HTML first; Radix or React Aria only for interaction complexity that warrants it.
- **Best original 3D creation:** Blender; best web rendering candidate: Three.js/R3F.
- **Best free 3D texture/model source with clear terms:** Poly Haven (CC0 assets).
- **Best low-dependency motion:** CSS for state transitions; Motion for React choreography; GSAP only for a justified timeline.
- **Best image source:** Hamayoon’s own approved photography and actual project captures; stock libraries are fallback material only.
- **Best color system reference:** Radix Colors for structured scales plus manual contrast verification; use generators for exploration, not final truth.
- **Best for beginners:** MDN and official framework documentation, supplemented by shader lessons from The Book of Shaders.
- **Best for advanced experimentation:** Three.js examples, GLSL learning resources, and Blender, with code/artwork rights checked individually.

---

## 5. Resource-to-page mapping

| Page / element | Resources to use | Avoid |
|---|---|---|
| Home hero | Approved display/body pair, custom SVG/3D, motion reference, actual positioning copy | Generic gradient, stock portrait, 3D that delays first content |
| Navigation | Semantic patterns, Radix/React Aria only if needed, selected icon family | Mixing component styles, hover-only navigation |
| Featured projects | Real project captures/diagrams, original cover treatment, accessible filter state | Fake UI screenshots or unsupported outcome claims |
| Case studies | Editorial examples, type scale, authored architecture diagrams, code blocks | Copying another case-study layout verbatim |
| Expertise | Clear evidence links, small custom diagrams/icons | Skill percentages or unlabeled proficiency claims |
| About | Verified biography, personal portrait if supplied, readable long-form type | Stock image presented as owner |
| Creative Lab | WebGL/shader references, original demos, fallback art | Unbounded particle scenes or large autoplay media |
| Journal | Readability references, article typography, code styles, table of contents | Decorative type that harms reading |
| Now | Light editorial layout and updated structured content | Hard-coded “current” statements that quickly go stale |
| Résumé | Conventional information hierarchy, PDF generation, metadata | Experimental treatment that hides contact/education |
| Contact | Accessible form pattern, feedback/validation states, keyboard tests | Unverified email/social links or inaccessible custom controls |
| Footer | Wordmark, restrained links, optional attribution/credits | Unnecessary icon clusters or animation loops |

---

## 6. Asset management and licensing register

Suggested structure, to be adapted during Phase 00:

```text
digital-signature/
├── design/
│   ├── research/
│   ├── inspiration/
│   ├── moodboards/
│   ├── typography/
│   ├── color-palettes/
│   ├── design-system/
│   └── components/
├── assets/
│   ├── images/{portraits,projects,editorial,backgrounds}/
│   ├── 3d/{models,textures,materials,environments}/
│   ├── motion/
│   ├── icons/
│   ├── illustrations/
│   ├── fonts/
│   └── videos/
└── documentation/
    ├── resource-library/
    ├── asset-licenses/
    ├── design-decisions/
    └── implementation-references/
```

### Asset register template

| Asset | Source URL / creator | Exact license / version | Attribution required? | Commercial use confirmed? | File / dimensions / size | Intended placement | Optimized? | Status |
|---|---|---|---|---|---|---|---|---|
| _Example placeholder only_ | _source page_ | _license link_ | _yes/no_ | _yes/no/unverified_ | _format, px, KB/MB_ | _page/section_ | _yes/no_ | _research / approved / rejected_ |

**Production gate:** no asset with unclear rights is approved. Do not rely on a search result snippet as the license; retain the exact creator/source page and license terms in the register. For fonts, store license text alongside the files where permitted. For source code, record repository URL, package version, license, and any copied snippets. For photographs of people, assess image permission and model/personality rights separately from the platform’s copyright license.

---

## 7. Technical and performance policy

- Use AVIF/WebP for raster images when supported by the chosen pipeline; retain sensible fallbacks.
- Use SVG for custom vectors and WOFF2 for self-hosted fonts, after checking embedding terms.
- Use GLB/GLTF for web 3D where appropriate; compress geometry and textures, cap texture sizes, and test on ordinary mobile hardware.
- Lazy-load 3D and noncritical media; never block the primary heading, navigation, or project links.
- Isolate the scene in a client-only component with a static/SVG fallback and unsupported-WebGL path.
- Pause rendering while offscreen or when reduced-motion is active; keep interaction available without pointer hover.
- Keep font families and weights limited; set fallbacks and avoid layout shift.
- Measure Core Web Vitals using field data when deployed. web.dev lists good thresholds of LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at the 75th percentile.
- Target WCAG 2.2 AA; include keyboard, focus, contrast, form error, screen-reader and reduced-motion testing.
- Do not adopt smooth-scroll libraries, cursor replacement, video backgrounds or postprocessing until a demonstrated design need and device/performance test exist.

---

## 8. Source and verification notes

Primary references used for rights and technical decisions:

- Figma Community copyright and licensing: https://help.figma.com/hc/en-us/articles/360042296374-Figma-Community-copyright-and-licensing
- Unsplash License: https://unsplash.com/license
- Pexels License: https://www.pexels.com/license/
- Poly Haven Asset License: https://polyhaven.com/license
- Blender License and artwork statement: https://www.blender.org/about/license/
- GSAP current pricing/license announcement: https://gsap.com/pricing/
- Motion for React documentation: https://motion.dev/docs/react
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- MDN reduced motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility
- Core Web Vitals: https://web.dev/articles/vitals
- shadcn/ui introduction: https://ui.shadcn.com/docs
- Official stack documentation: https://nextjs.org/docs, https://react.dev/, https://www.typescriptlang.org/docs/, https://tailwindcss.com/docs

**Verification boundary:** Pricing, account requirements and access restrictions for inspiration platforms, premium foundries, design tools and SaaS authoring services are deliberately not stated as fixed facts unless an official current page was confirmed. Recheck those facts at the time of selection or purchase. Exact downloadable assets and community code always require an asset-level license review.

---

## 9. Review and next decision

This baseline meets the purpose of establishing a usable research ecosystem, but the **approved visual direction, final palette, final font pair, chosen icon family, and signature artwork remain unapproved**. The next creative-direction step should compare selected references and the five typography/palette studies, prototype the two leading signature concepts, and then record the owner’s decision. The Phase 00 workspace should preserve this library and avoid prematurely treating any candidate as final.
