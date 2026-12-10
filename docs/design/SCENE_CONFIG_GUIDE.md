# MADMYTH Scene Configuration Guide

All 8 homepage scenes, camera keyframes, hero poses, exploded offsets, tier overrides, and asset paths are configured in one data-driven file: **`src/components/scene/scene.config.ts`**.

---

## 1. Swapping the Hero Object (`HERO_OBJECT`)

```ts
export const HERO_OBJECT: HeroObjectId = "esp32-dev-board";
// Supported values: "esp32-dev-board" | "bare-pcb" | "microchip"
```

Changing `HERO_OBJECT` updates the rendered hero assembly in `src/components/scene/HeroObject.tsx` without touching `SceneCanvas`, `ScrollBridge`, or `WorkbenchPhysics`.

---

## 2. Dropping In the Artist GLB (Replacing the Procedural Placeholder)

Currently, `HERO_ASSET_CONFIG.sourceMode` is set to `"procedural-placeholder"` because no final human-authored GLB has been delivered yet.

When `public/models/hero-board.glb` (and optional `public/models/hero-board-mobile.glb`) is ready per `docs/design/ASSET_REQUIREMENTS.md`:

1. Validate the GLB with `glTF-Validator` (`0` errors) and verify all 6 exact node names exist: `pcb`, `mcu`, `antenna`, `headers`, `sensor`, `battery`.
2. Place Draco / Basis / KTX2 WASM decoders under `public/decoders/` (same-origin only — never load decoders from external CDNs).
3. Verify payload budgets:
   - Desktop GLB `<= 1.5 MB`, `<= 60,000` triangles
   - Mobile GLB `<= 800 KB`, `<= 25,000` triangles
4. Update `HERO_ASSET_CONFIG.sourceMode` in `src/components/scene/scene.config.ts` from `"procedural-placeholder"` to `"glb"` and wire `useGLTF` inside `HeroObject.tsx` via `resolveHeroAsset()` (`src/components/scene/loaders/assetLoader.ts`).
5. Re-capture or drop artist static fallback posters into `public/posters/scene-*.png` (or `.webp`, `<= 120 KB` each).

---

## 3. Tuning Camera Keyframes & Explode Offsets

Each entry in `SCENE_CONFIGS` defines:

- `scrollRange`: Contiguous `[start, end]` slice within `[0.0, 1.0]` (validated by `validateSceneConfigs()` in Vitest).
- `camera`: `{ position: [x, y, z], target: [x, y, z], fov }`.
- `objectPose`: `{ position, rotation, scale, explodeFactor, accentGlow, packageBoxOpacity, idleSpinSpeed }`.
- `posterPath`: Same-origin path starting with `/` (validated by `isSafeSameOriginAssetPath()`).
- `tierOverrides`: Per-tier physics and prop caps (`low` and `static` must always have `enableDynamicPhysics: false`).

To tune how far sub-parts separate in Scene 2 (`universe`) and reassemble in Scene 6 (`process`), adjust `HERO_EXPLODE_OFFSETS` and `PROCESS_REASSEMBLY_ORDER` in `scene.config.ts`, then run `npm run test:unit` to confirm config validation passes.

---

## 4. Colour Tokens in WebGL

Never hardcode hex/rgb strings inside `src/components/scene/**`. All WebGL PBR material colours live in `src/config/scene-tokens.ts` and read live CSS custom properties from `src/styles/tokens.css` at runtime via `resolveScenePalette()`.
