# Signature Centerpiece — Spatial Behavior Contract

**Approved foundation:** SVG-first Signature Lattice.  
**Decision:** Keep the static SVG as the universal public experience. A 3D layer is a future, optional progressive enhancement—not the default, not required to reveal content, and not implemented in this phase.

## Default state and fallback

- Draw the current original SVG lattice immediately in the Phase 03 dark stage.
- No loading indicator, black canvas, network dependency, camera setup wait or content gate.
- On unsupported WebGL, reduced motion, coarse pointer, save-data/low-power hints, JS failure, tab visibility loss or scene error: keep the exact static SVG and text. The fallback is a complete intentional visual, not an error graphic.
- No text labels, project facts or navigation live only inside canvas/WebGL.

## If a later 3D prototype is separately approved

| Behavior | Contract |
|---|---|
| **Idle** | At rest the scene is static. No continuous orbit, pulsing shader, particle field or endless loop. The hero's one-time entrance is the idle introduction. |
| **Pointer** | Fine-pointer only. One passive listener on the hero stage; normalized target clamped to ±0.5. Camera target offset ≤2 px and lattice rotation ≤±2°. Interpolate to the target in 180 ms; return to neutral in 220 ms on pointer leave. Do not track the global cursor. |
| **Touch** | First release: no drag-to-rotate and no gesture capture, preserving natural vertical scroll. Tap feedback is provided by normal controls; the artwork remains static. A future direct-manipulation test must include a visible reset and never be needed for access. |
| **Camera** | Fixed perspective/orthographic framing; no dolly, zoom, orbit or scroll-linked camera movement. Preserve Phase 03 crop and safe area. |
| **Rotation** | Only low-amplitude group rotation around the composition's visual center. No full spins or random orientation. |
| **Depth** | Single shallow depth separation, maximum screen-space offset 4 px; no parallax on labels or content. |
| **Lighting** | Fixed soft key light and restrained green/lime material response. Pointer may shift a highlight slightly, not the palette or contrast of overlaid text. Avoid bloom and post-processing. |
| **Scroll response** | None. The hero does not pin, scrub, or accelerate with scroll. Leaving viewport pauses/unmounts the scene. |
| **State change** | SVG is baseline. If 3D enhancement loads, crossfade art only over 220 ms after its first valid frame; never hide text or wait for it. If scene fails, immediately restore SVG. |
| **Mobile/tablet** | SVG only by default; no canvas on coarse pointer for the first release. No pointer response on tablet. |
| **Reduced motion** | Do not import/initialize the 3D module. Static SVG only. |

## Performance guardrails for any later build

- One isolated React Three Fiber/Three.js scene; no second animation framework.
- Lazy-load only after the hero is in view, user preference is known and device hints allow it.
- `devicePixelRatio` cap: 1.25 mobile / 1.5 desktop; target at most 30 FPS for optional pointer response.
- On-demand rendering while pointer target changes; render one final frame and sleep at rest. No permanent RAF loop.
- Pause on `visibilitychange`, intersection exit and route teardown; dispose geometry/materials/textures.
- Measure GPU/CPU, memory and battery on a mid-range Android phone and ordinary laptop; if this costs scroll/input responsiveness, keep SVG.

## Approval boundary

The 3D behavior above is a technical exploration contract only. It is not an approved requirement to build WebGL. The SVG-first concept is the selected and shippable design; a measured prototype and separate owner approval are required before adding 3D.
