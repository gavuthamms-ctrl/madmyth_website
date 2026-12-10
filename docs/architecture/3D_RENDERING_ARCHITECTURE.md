# MADMYTH 3D Rendering Architecture (Phase 4)

## 1. Architectural Boundary & Commerce Isolation

MADMYTH enforces a hard separation between the marketing 3D experience and transactional commerce routes:

- **Single Persistent Canvas:** `src/components/scene/SceneCanvas.tsx` is mounted **once** inside `src/app/(marketing)/layout.tsx`. It never unmounts or recreates the WebGL context across homepage scenes.
- **Zero 3D Outside `(marketing)`:** `(shop)`, `(auth)`, `(account)`, `(admin)/admin`, `src/features/*`, `src/lib/*`, `src/components/ui/*`, `src/components/layout/*`, and `src/components/navigation/*` are prohibited from importing `three`, `@react-three/*`, `gsap`, `lenis`, or `src/components/scene/*`. Enforced at lint time via ESLint `no-restricted-imports` (`eslint.config.mjs`) and verified against `.next/static/` production chunks.
- **Zero-3D Footer Preference Bridge:** The Footer `"Reduce 3D"` toggle reads/writes `madmyth:reduce-3d` via `src/lib/scene-preferences.ts` (zero 3D dependencies), keeping `Footer` safe for `ShopShell` and `DashboardShell`.

---

## 2. First-Paint & LCP Protection

1. All homepage headings, copy, CTAs, and structured data render on the server inside `src/app/(marketing)/page.tsx`.
2. `src/components/scene/fallbacks/ScenePoster.tsx` renders an immediate same-origin static poster (`public/posters/scene-*.png`) at `z-base`.
3. `src/components/scene/SceneCanvasClient.tsx` is dynamically imported with `ssr: false` only after client hydration + `requestIdleCallback` / `setTimeout` defer.
4. Once Three.js renders its first frame (`useFrame` sets `canvasReady: true`), the canvas wrapper fades from `opacity-0` to `opacity-100` over the poster. First paint and LCP are never blocked by WebGL.

---

## 3. Single Source of Truth Scroll Pipeline

```
Lenis smooth scroll (desktop High/Medium only)
  └─> GSAP ScrollTrigger (#homepage-scroll-root, scrub: true)
        └─> Zustand store (src/components/scene/useSceneProgress.ts)
              └─> R3F useFrame() -> HeroObject + SceneDirector camera
```

- **Ownership Split:** GSAP owns scroll-linked timelines; Framer Motion owns UI micro-interactions only (`MotionProvider`). Never animate the same property with both.
- **Determinism:** `sampleSceneAtProgress(progress)` in `src/components/scene/scene.config.ts` is a pure function of `[0..1]`, guaranteeing identical transforms on forward scroll, fast reverse scroll, anchor jumps, and resize.
- **Mobile & Reduced Motion:** Lenis and pointer parallax are strictly disabled on touch (`pointer: coarse`), mobile viewports (`< 1024px`), `Low`/`Static` tiers, and `prefers-reduced-motion: reduce`. Native touch scrolling is never trapped.

---

## 4. 4-Tier Quality Matrix (`src/components/scene/quality.ts`)

| Tier | Trigger Conditions | Canvas | DPR Cap | Shadows | Reflections | Dynamic Physics |
| --- | --- | --- | --- | --- | --- | --- |
| `high` | Capable desktop GPU (`> 4` cores, `> 4 GB` RAM, hardware WebGL) | Yes | `1.75` | Soft percentage | Procedural PMREM `RoomEnvironment` | Yes (`<= 24` props, `<= 40` total) |
| `medium` | Mobile, mid-tier laptops, or Software WebGL (SwiftShader) | Yes | `1.25` (`1.0` SW GL) | Baked bench only | Procedural PMREM `RoomEnvironment` | Yes (`<= 10` props, `<= 12` total) |
| `low` | Constrained hardware (`<= 2` cores & `<= 2 GB` RAM) or `PerformanceMonitor` FPS demotion | No | `1.0` | None | None | No |
| `static` | No WebGL, runtime error / context loss, `prefers-reduced-motion`, Save-Data, user `"Reduce 3D"`, or `?static3d=1` | No | `1.0` | None | None | No |

---

## 5. Physics Handoff (`@react-three/rapier`)

- `src/components/scene/physics/WorkbenchPhysics.tsx` is lazy-loaded (`React.lazy`) inside an isolated error boundary **only** while `activeSceneId` is `"customization"` (Scene 4) or `"marketplace"` (Scene 5) on High/Medium tiers.
- Fixed timestep (`timeStep={1 / 60}`), simple `cuboid` colliders only (never `trimesh` on moving bodies), sleeping enabled (`canSleep`), paused automatically when browser tab is hidden.
- `<HeroObject hiddenForDynamicPhysics={isDynamicPhysicsActive} />` hides cleanly during Scenes 4–5 and resumes seamlessly in Scenes 1–3 and 6–8.
- Scrolling back into Scene 4 or 5 (or clicking `"Reset modules"` / `"Drop again"`) increments `physicsResetNonce`, deterministically re-seeding every rigid body without `Math.random()`.

---

## 6. Memory Hygiene & Telemetry

- `frameloop="demand"` renders frames only on scroll, pointer parallax, active settling, or awake physics bodies (`PhysicsWakeInvalidator`). Rendering halts completely when the tab is hidden (`visibilitychange`).
- Every custom `BufferGeometry`, `Material`, `CanvasTexture`, `PMREMGenerator`, and `RoomEnvironment` is explicitly `.dispose()`d on unmount.
- Read-only telemetry via `window.__MADMYTH_SCENE_DEBUG__()` exposes `renderer.info` (`calls`, `triangles`, `geometries`, `textures`) for automated Playwright leak checks.
