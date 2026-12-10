# MADMYTH Design System

> **Visual concept:** A late-night engineer's bench lit by one warm lamp — dark matte surfaces, fine 1px technical linework, warm cream typography, and a single signal orange accent used sparingly.

---

## 1. Design Principles (Decision Filter)

Every layout, component, and motion decision in MADMYTH is tested against five principles:

1. **The object is the protagonist.** Hardware, schematics, and specifications lead the visual hierarchy; chrome stays quiet.
2. **One world.** Marketing, catalogue, custom builder, customer account, and admin workbench share one cohesive palette, typographic scale, and hairline discipline.
3. **Every motion has a reason.** Motion confirms state changes, orientation, or spatial relationships—never decoration. All UI motion respects `prefers-reduced-motion`.
4. **Commerce is never blocked by spectacle.** Navigation, pricing, stock availability, and UPI payment states remain immediately scannable and accessible on low-bandwidth Indian mobile devices.
5. **Subtract first.** Separate surfaces with 1px hairlines and deliberate spacing rather than shadows, blurs, or extra borders.

---

## 2. Hard Prohibitions (Enforced by Lint & CI)

- **No purple/blue neon gradients** and **no arbitrary CSS gradients** (only a subtle 3D-scene vignette is permitted in Phase 4).
- **No glassmorphism** (`backdrop-blur-*` is banned). Overlays use solid ink at fixed opacity (`bg-overlay` -> `--mm-overlay`).
- **No drop shadows for separation** (`shadow-*` is banned). Use 1px hairline borders (`border-border` / `--mm-line`).
- **No hardcoded hex or `rgb()` colours** in `src/components/**` or `src/app/**`.
- **No arbitrary utility values** for tracking (`tracking-[...]`) or radii (`rounded-[...]`).
- **No stock photography, AI-generated illustrations, fake reviews/metrics/logos, or copied assets/copy/code.**

---

## 3. Token Architecture

Single source of truth: **`src/styles/tokens.css`**, mapped into Tailwind CSS v4 via `@theme inline` in **`src/app/globals.css`**.

### 3.1 Core Palette (60–30–10 Discipline)

| Token | Value | Role |
| --- | --- | --- |
| `--mm-ink-950` | `#0B0B0C` | Primary page canvas (`bg-background`) |
| `--mm-ink-900` | `#121214` | Primary elevated surface / cards (`bg-surface`, `bg-card`) |
| `--mm-ink-800` | `#1A1A1D` | Secondary controls, inputs, hover fills (`bg-surface-elevated`, `bg-muted`) |
| `--mm-line` | `#2A2A2E` | 1px hairline borders and dividers (`border-border`) |
| `--mm-cream-50` | `#F3EEE4` | Primary foreground text (`text-foreground`) |
| `--mm-cream-400` | `#A8A296` | Secondary / metadata text (`text-muted-foreground`) |
| `--mm-signal` | `#FF5A1F` | Primary CTA fill & focal accent (`bg-signal`, max 1–2 uses per viewport) |
| `--mm-signal-hover` | `#FF7A3D` | Hover fill for signal controls |
| `--mm-overlay` | `rgba(11, 11, 12, 0.84)` | Solid modal/sheet scrim (`bg-overlay`) |

### 3.2 Functional Status Tokens (Status Only — Never Decorative)

Every status colour is paired with **both** a text label and an icon via `<StatusChip />`:

| Role | Dark Surface Token | Light Cream Surface Token (`[data-surface="light"]`) |
| --- | --- | --- |
| Signal / Action | `#FF5A1F` | `#9E2D06` |
| Success | `#3DDC97` | `#095938` |
| Warning | `#FFB020` | `#734400` |
| Danger | `#FF4D4D` | `#9B1C15` |
| Info | `#6AA8FF` | `#1B43B8` |

All **43** foreground/background combinations (including alpha-composited status chips inside elevated light cards) are verified programmatically by `npm run check:contrast` to pass **WCAG 2.1 AA (`>= 4.5:1`)**. See `docs/development/CONTRAST_REPORT.md`.

### 3.3 Scoped Light Cream Surface Policy

Light surfaces are permitted **ONLY** inside `<LightSection />` (`data-surface="light"`), reserved strictly for:
- The **Components marketplace** (dense BOM / SKU scanning)
- **Long-form reading** (technical docs, policies, engineering guides)

Inside `[data-surface="light"]`, semantic tokens automatically invert (`--background: #F3EEE4`, `--card: #EAE4D8`, `--foreground: #0B0B0C`, `--muted-foreground: #524F49`, `--border: #CFC8BC`, and AA-calibrated `*-on-cream` status tokens). Components never hardcode light-mode colours.

### 3.4 Spacing, Radii, Breakpoints & Z-Index

- **Base grid unit:** `4px` (`--mm-space-1` through `--mm-space-24`).
- **Radii (non-circular scale):**
  - `rounded-sm` -> `--mm-radius-sm: 4px` (inputs, chips, buttons, tabs)
  - `rounded-md` -> `--mm-radius-md: 8px` (cards, dialogs, sheets, popovers)
  - `rounded-pill` -> `--mm-radius-pill: 999px` (pills, cart count badges, switches)
- **Touch targets:** Minimum `44px × 44px` (`min-h-11` / `size-11`) across interactive controls.
- **Breakpoints:** `xs: 480px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`; max container width `1440px` with `24px` mobile / `48px` desktop gutters.
- **Z-index scale:** `z-base (0)`, `z-sticky (20)`, `z-header (40)`, `z-dropdown (50)`, `z-overlay (60)`, `z-modal (70)`, `z-toast (80)`, `z-tooltip (90)`.

---

## 4. Typography

Loaded via `next/font/google` in `src/app/layout.tsx` with `display: "swap"` and zero layout shift (`CLS = 0`):

- **Primary Grotesk:** `Geist` (`--font-geist-sans`)
- **Technical Mono:** `Geist Mono` (`--font-geist-mono`) — capped under ~5% of visible text; used strictly for prices (`tabular-nums`), SKUs, order/quotation numbers, status metadata, and labels.

### Fluid Type Scale (`src/app/globals.css`)

| Utility | Size (`clamp`) | Line Height | Tracking | Role |
| --- | --- | --- | --- | --- |
| `.text-display-xl` | `clamp(2.5rem, 6vw, 4.75rem)` | `1.04` | `-0.03em` | Hero display headline |
| `.text-display-lg` | `clamp(2rem, 4.2vw, 3.5rem)` | `1.08` | `-0.025em` | Section hero heading |
| `.text-h1` | `clamp(1.75rem, 3vw, 2.5rem)` | `1.12` | `-0.02em` | Page heading (`<h1>`) |
| `.text-h2` | `clamp(1.375rem, 2.2vw, 1.875rem)` | `1.2` | `-0.015em` | Section heading (`<h2>`) |
| `.text-h3` | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.3` | `-0.01em` | Card / subsection heading (`<h3>`) |
| `.text-body-lg` | `1.125rem` (`18px`) | `1.6` | `0` | Lead paragraphs |
| `.text-body` | `1rem` (`16px`) | `1.6` | `0` | Default copy (`.measure-body` caps width at `65ch`) |
| `.text-body-sm` | `0.875rem` (`14px`) | `1.5` | `0` | Dense UI & tables |
| `.text-label` | `0.75rem` (`12px`) | `1.3` | `+0.08em` | Uppercase mono eyebrow / field metadata |
| `.text-mono-data` | `0.8125rem` (`13px`) | `1.4` | `0` | Tabular numerals (`font-variant-numeric: tabular-nums`) |

---

## 5. Motion Ownership & Reduced Motion

- **UI Motion (Phase 3+):** Owned exclusively by **`framer-motion`** wrapped in `<MotionProvider>` (`<MotionConfig reducedMotion="user">`) in `src/app/layout.tsx`.
  - Shared presets live in `src/lib/motion/variants.ts`: `fadeVariants`, `fadeUpVariants`, `scaleInVariants`, `staggerListVariants`, `staggerItemVariants`.
  - Only `transform` and `opacity` are animated; durations follow `--mm-dur-fast (150ms)`, `--mm-dur-base (300ms)`, `--mm-dur-slow (700ms)`.
  - `src/hooks/use-reduced-motion.ts` provides an SSR-safe `useSyncExternalStore` hook defaulting to `true` before hydration.
- **3D & Scroll Choreography (Phase 4, Marketing Only):** Owned exclusively by `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `gsap`, and `lenis` inside `src/app/(marketing)` and future `src/components/scene/*`. ESLint blocks importing these libraries anywhere else, and build verification confirms `0` occurrences in `.next/static/` during Phase 3.

---

## 6. Automated Enforcement

1. **ESLint Custom Rule (`madmyth/no-design-token-violations` in `eslint.config.mjs`):** Fails lint if any file in `src/components/**` or `src/app/**` (excluding `src/config/brand-tokens.ts` and `opengraph-image.tsx`/`icon.tsx`/`apple-icon.tsx`) contains hardcoded hex/rgb values, `backdrop-blur`, `shadow-*`, `bg-gradient-*`/`bg-linear-*`, or arbitrary `tracking-[...]`/`rounded-[...]`.
2. **CLI Check (`npm run check:tokens`):** Runs `scripts/check-design-tokens.mjs` across `src/components` and `src/app`.
3. **Contrast Check (`npm run check:contrast`):** Runs `scripts/contrast-audit.mjs` directly against `src/styles/tokens.css` (43 pairs).
4. **CI Gate (`.github/workflows/ci.yml`):** Executes `format:check`, `check:tokens`, `check:contrast`, `lint`, `typecheck`, `test`, `build`, and bundle hygiene checks on every PR and push.
