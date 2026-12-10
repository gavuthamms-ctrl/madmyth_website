# MADMYTH 3D & Visual Asset Requirements (Phase 4 Handoff Brief)

> **Phase 4 Status (Active Placeholder):** Because no final human-authored GLB was supplied prior to Phase 4, the homepage mounts a clearly labelled procedural placeholder board (`src/components/scene/HeroObject.tsx`, `HERO_ASSET_CONFIG.sourceMode = "procedural-placeholder"`) implementing the exact 6 named sub-part nodes below, plus 8 procedural placeholder static posters (`public/posters/scene-*.png`, `45 KB – 102 KB` each). Drop in the artist GLB and final posters per `docs/design/SCENE_CONFIG_GUIDE.md` with zero engine rewrite.

---

## 1. Hero Object — Original MADMYTH ESP32-Class Development Board

- **File:** `public/models/hero-board.glb` (desktop) and `public/models/hero-board-mobile.glb` (optional LOD)
- **Originality Requirement:** **100% original industrial design.** Do NOT trace, scan, or copy any commercial ESP32 DevKit, Arduino, Raspberry Pi, or competitor board silkscreen or outline.
- **Swappability Contract:** Phase 4 mounts the hero model via `HERO_OBJECT` in `src/components/scene/scene.config.ts`. Keeping the exact named scene graph nodes below guarantees any future board revision drops in cleanly.

### 1.1 Required Named Mesh Nodes (Exact Case-Sensitive Names)

| Node Name | Description | Animation / Exploded-View Role (Phase 4) |
| --- | --- | --- |
| `pcb` | Matte-black 4-layer PCB substrate with chamfered corners, mounting holes, and fine cream silkscreen fiducials. | Static reference chassis (`origin = [0, 0, 0]`). |
| `mcu` | Brushed-metal RF shield can + QFN microcontroller package with subtle laser-etched MADMYTH monogram (`M`). | Lifts vertically on exploded view (`+Y`). |
| `antenna` | Integrated PCB meander / ceramic RF antenna module along the top edge. | Translates outward (`-Z / +Y`) to reveal trace routing. |
| `headers` | Dual-row 2.54mm gold-plated pin headers along left and right edges. | Separates laterally (`±X`). |
| `sensor` | Daughter IMU / environmental sensor breakout module seated on board headers. | Elevates above PCB (`+Y`) for spec callout. |
| `battery` | Compact LiPo cell + JST connector mounted cleanly on underside / rear bay. | Translates downward (`-Y`) on inspect orbit. |

### 1.2 Material & Finish Direction (Bench-Lamp Aesthetic)

- **Solder Mask (`pcb`):** Deep matte charcoal-black (`#111214` base, roughness `0.72–0.82`, clearcoat `0.05`) — never glossy plastic.
- **Copper & Pads:** Warm brushed gold (`#C8A45D`, metalness `0.9`, roughness `0.28`).
- **Shield Can & USB-C Shell (`mcu`):** Brushed bead-blasted aluminium/nickel (`metalness: 0.88`, `roughness: 0.35`).
- **Silkscreen:** Warm cream (`#F3EEE4`, matte) matching MADMYTH typography weight; no fake compliance logos.
- **Single Signal Accent:** **ONE** physical element in MADMYTH Signal Orange (`#FF5A1F`) — specifically the tactile boot/reset micro-switch cap OR the JST retention clip. Never paint multiple parts orange.

---

## 2. Secondary Workbench Props

- **File:** `public/models/props.glb`
- **Contents:** Modular low-poly engineering bench accents (optional subtle caliper jaw, brass standoff, jumper header block) separated into clean named nodes (`prop_standoff`, `prop_jumper`, `prop_heatsink`) so Phase 4 can toggle visibility by device tier.
- **Hard Rule:** Zero random floating geometric primitives (no spheres, toruses, neon rings, or glass blobs).

---

## 3. Technical Budgets & Export Pipeline

| Requirement | Desktop Target | Mobile Target |
| --- | --- | --- |
| Total GLB Payload (`hero-board.glb`) | `<= 1.5 MB` | `<= 800 KB` |
| Triangle Count (`hero-board.glb`) | `<= 60,000 tris` | `<= 25,000 tris` |
| Draw Calls (after material batching) | `<= 12` | `<= 8` |
| Compression | Draco or Meshopt geometry compression | Draco or Meshopt |
| Textures | KTX2 (Basis Universal) PBR maps (`<= 1024px` max; `512px` mobile) | KTX2 (`<= 512px`) |
| Coordinate System | glTF 2.0 right-handed (`+Y` up, `+Z` front), real-world meters scaled cleanly | Same |
| Pivot & Bounds | Centered at `[0, 0, 0]`, normalized bounding box width ~`0.10m` | Same |

---

## 4. Lighting, Environment & Static Fallbacks

- **Baked Environment:** Single compact PMREM/HDRI studio bench-lamp environment map (`<= 250 KB`, warm key light `3200K–3600K` top-right, cool neutral rim fill) stored at `public/environments/bench-lamp.hdr` or `.ktx2`.
- **Static Poster per Scene:** High-resolution static fallback renders (`public/posters/hero-board-poster.webp` and `hero-board-mobile.webp`, `<= 120 KB` each, `#0B0B0C` seamless edge fade) used for:
  - Instant LCP before WebGL hydrates
  - `prefers-reduced-motion: reduce` users
  - Low-end mobile devices / WebGL context-loss fallback
  - Automated Playwright / headless environments without GPU acceleration

---

## 5. Delivery Checklist (Artist -> Engineering)

- [ ] Validates cleanly in `glTF-Validator` with **0 errors**.
- [ ] All 6 required node names (`pcb`, `mcu`, `antenna`, `headers`, `sensor`, `battery`) verified via `gltf-transform inspect`.
- [ ] All transforms applied (scale `[1, 1, 1]`), zero unused materials/UV channels/cameras/lights embedded in GLB.
- [ ] License & originality confirmation signed off (100% original geometry & silkscreen).
