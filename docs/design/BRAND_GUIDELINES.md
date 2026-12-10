# MADMYTH Brand Identity & Voice Guidelines

## 1. Visual Concept

**A late-night engineer's bench lit by one warm lamp.**
Dark matte surfaces (`ink-950`, `ink-900`, `ink-800`), warm paper-like cream ink (`cream-50`, `cream-400`), hairline `1px` technical rules (`line`), and a single calibrated orange indicator (`signal`) reserved for primary actions and active focus. Every element earns its place—subtract first.

---

## 2. Logo System

All MADMYTH marks are hand-built geometric vector assets derived from a 4px grid—never AI-generated and never dependent on external system fonts.

### 2.1 Files & Component
- Wordmark SVG: `public/brand/madmyth-wordmark.svg`
- Compact "M" Monogram SVG: `public/brand/madmyth-mark.svg`
- SVG Favicon: `public/brand/favicon.svg`
- Maskable PWA SVG source: `public/brand/madmyth-icon-maskable.svg` (rendered to `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`)
- React component: `<Logo variant="primary | inverse | mono | accent" kind="wordmark | mark | lockup" size="sm | md | lg" />` (`src/components/brand/logo.tsx`)

### 2.2 Approved Variants
| Variant | Surface | Construction | When to Use |
| --- | --- | --- | --- |
| `accent` | Dark (`ink-950` / `ink-900`) | `cream-50` letterforms + `signal` on the single terminal registration pad only | Primary brand header, hero, OG card |
| `primary` | Dark (`ink-950` / `ink-900`) | Solid `cream-50` throughout | Secondary headers, footers, dark surfaces where the signal budget is spent on a primary CTA |
| `inverse` | Light (`cream-50` via `LightSection`) | Solid `ink-950` throughout | Components marketplace light band, printed invoices, spec sheets |
| `mono` | Any compliant contrast surface | Single `currentColor` fill | Co-branded or restricted monochrome contexts |

### 2.3 Clear-Space & Minimum Sizes
- **Clear-space:** Maintain at least `1×` cap-height of the "M" around all four sides of the wordmark or monogram. No text, borders, or badges may enter this zone.
- **Minimum digital size:** Wordmark `88px` wide (`20px` height / `size="sm"`). Compact "M" monogram `16px × 16px` (favicon) or `24px × 24px` in UI (`size="sm"`).
- **Minimum print size:** Wordmark `22mm` wide; monogram `6mm × 6mm`.

### 2.4 Misuse (Never Do)
- Never apply gradients, purple/blue neon glows, drop shadows, or `backdrop-blur` behind the logo.
- Never stretch, skew, outline, or rotate the letterforms.
- Never apply `signal` (`#FF5A1F`) to more than the single registration pad (do not colour entire letters orange).
- Never place the `primary` variant on light cream or the `inverse` variant on dark ink.
- Never attach marketing taglines, status pills, or pulsing dots inside the clear-space zone.

---

## 3. Brand Voice & Copy Rules

### 3.1 Core Voice
**Short. Confident. Plain.** Speak like a senior lab partner who respects the builder's time and intelligence.
- Use active verbs and exact units (`₹2,450`, `3.3V`, `4–6 business days`, `2.54mm pitch`).
- Never use empty hype ("revolutionary", "world-class", "game-changing", "disruptive").
- Never talk down to beginners or joke about a customer's budget, deadlines, or skill level.

### 3.2 Do / Don't Examples
| Context | Do | Don't |
| --- | --- | --- |
| Primary CTA | `Order project` / `Submit request` | `Launch Your Dream Journey Now!` |
| Empty reviews | `Reviews appear here after your first verified order.` | `4.9★ rated by 10,000+ engineers!` |
| Out of stock | `Temporarily unavailable. Request a build alert.` | `Oops! This hot item flew off our shelves!` |
| UPI payment step | `Scan the UPI QR code and upload your payment reference. Our team verifies payments manually within 2–4 working hours.` | `Pay instantly with our seamless fintech checkout!` |
| Validation error | `Enter a valid 6-digit Indian PIN code.` | `Whoopsie! That pincode doesn't compute.` |

### 3.3 Engineering Wit Policy
- **Allowed (sparingly):** Footer sign-off, `404` page, technical spec-sheet captions (e.g., `"404 · Open circuit — the route you asked for isn't wired."`).
- **Strictly Forbidden:** Checkout, UPI payment instructions, confirmation/refund screens, form validation errors, account security, legal terms, and order failure states.

### 3.4 Microcopy Patterns
- **Buttons:** 1–3 words, verb + object (`Add to cart`, `Upload payment proof`, `Download BOM`).
- **Empty states:** State what belongs here + one clear next action. Never invent counts, logos, or reviews.
- **Errors:** State what failed + what the user can do next in plain English. Never display stack traces, SQL errors, or internal codes.
- **Success messages:** Confirm the recorded action and the next step (`Payment proof received. Status will update once verified by operations.`).
- **Status labels:** Use exact canonical labels from `StatusChip` (always paired with an icon, never colour alone).

---

## 4. Iconography & Technical-Line Illustrations

### 4.1 Iconography (`<Icon />`)
- Library: **Lucide React** exclusively, wrapped via `src/components/brand/icon.tsx`.
- Stroke weight: **`1.5px`** fixed.
- Standard sizes: **`20px` (`md`)** and **`24px` (`lg`)** (`16px` / `sm` allowed only inside compact status chips).
- Accessibility: Decorative icons paired with text receive `aria-hidden="true"`. Standalone meaningful icons require an explicit `label` prop (`role="img"` + `aria-label`).

### 4.2 Technical-Line Style Spec
- Primary stroke: `cream-400` (`#A8A296`) on dark ink surfaces; `ink-950` at reduced opacity on light cream surfaces.
- Stroke width: `1px` hairlines (`1.25px` maximum for primary waveform or RF trace emphasis).
- Accent rule: At most **one** registration dot or trigger marker in `signal` (`#FF5A1F`) per diagram.
- Grid backdrop: `1px` hairline grid every `64px` at `4–6%` opacity (`<TechnicalGridPattern />`).
- Exploded-view callouts: `45°` elbow leader lines with origin pad and uppercase mono code + plain caption (`<LeaderCallout />`).
- Hand-built primitives (`src/components/brand/technical-illustrations.tsx`): `SchematicFragment`, `SignalWaveform`, `LeaderCallout`, `BoardOutline` (original ESP32-class board silhouette showing `pcb`, `mcu`, `antenna`, `headers`, `sensor`, `battery`), and `TechnicalGridPattern`.

### 4.3 Easter Egg (Documented Concept Only — Not Implemented)
- **Concept:** Pressing a subtle hardware-bench chord (e.g., `Shift + B` on non-input focus in the marketing experience) could briefly toggle an orthographic silkscreen measurement overlay (millimetre board dimensions and grid coordinates) for engineers inspecting the page, strictly disabled when `prefers-reduced-motion` is active and completely absent from checkout/account/admin routes.
- **Status:** Idea documented only; **not implemented** in Phase 3.
