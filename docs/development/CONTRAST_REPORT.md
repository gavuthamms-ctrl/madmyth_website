# MADMYTH WCAG 2.1 Contrast Audit Report

Measured programmatically directly from `src/styles/tokens.css` via `node scripts/contrast-audit.mjs` (sRGB relative luminance formula per WCAG 2.1). Minimum required thresholds: **4.5:1** for body/normal text, **3.0:1** for large text and UI boundaries.

---

## 1. Dark Workbench Surfaces (`ink-950`, `ink-900`, `ink-800`)

| Foreground Token | Hex | Background Token | Hex | Measured Ratio | WCAG Result |
| --- | --- | --- | --- | --- | --- |
| `cream-50` | `#F3EEE4` | `ink-950` | `#0B0B0C` | **17.01:1** | AAA (Pass) |
| `cream-400` | `#A8A296` | `ink-950` | `#0B0B0C` | **7.75:1** | AAA (Pass) |
| `signal` | `#FF5A1F` | `ink-950` | `#0B0B0C` | **6.31:1** | AA (Pass) |
| `signal-hover` | `#FF7A3D` | `ink-950` | `#0B0B0C` | **7.59:1** | AAA (Pass) |
| `success` | `#3DDC97` | `ink-950` | `#0B0B0C` | **11.13:1** | AAA (Pass) |
| `warning` | `#FFB020` | `ink-950` | `#0B0B0C` | **10.76:1** | AAA (Pass) |
| `danger` | `#FF4D4D` | `ink-950` | `#0B0B0C` | **6.02:1** | AA (Pass) |
| `info` | `#6AA8FF` | `ink-950` | `#0B0B0C` | **8.11:1** | AAA (Pass) |
| `cream-50` | `#F3EEE4` | `ink-900` | `#121214` | **16.18:1** | AAA (Pass) |
| `cream-400` | `#A8A296` | `ink-900` | `#121214` | **7.37:1** | AAA (Pass) |
| `signal` | `#FF5A1F` | `ink-900` | `#121214` | **6.00:1** | AA (Pass) |
| `success` | `#3DDC97` | `ink-900` | `#121214` | **10.59:1** | AAA (Pass) |
| `warning` | `#FFB020` | `ink-900` | `#121214` | **10.23:1** | AAA (Pass) |
| `danger` | `#FF4D4D` | `ink-900` | `#121214` | **5.72:1** | AA (Pass) |
| `info` | `#6AA8FF` | `ink-900` | `#121214` | **7.71:1** | AAA (Pass) |
| `cream-50` | `#F3EEE4` | `ink-800` | `#1A1A1D` | **15.02:1** | AAA (Pass) |
| `cream-400` | `#A8A296` | `ink-800` | `#1A1A1D` | **6.84:1** | AA (Pass) |
| `signal` | `#FF5A1F` | `ink-800` | `#1A1A1D` | **5.57:1** | AA (Pass) |
| `success` | `#3DDC97` | `ink-800` | `#1A1A1D` | **9.83:1** | AAA (Pass) |
| `warning` | `#FFB020` | `ink-800` | `#1A1A1D` | **9.49:1** | AAA (Pass) |
| `danger` | `#FF4D4D` | `ink-800` | `#1A1A1D` | **5.31:1** | AA (Pass) |
| `info` | `#6AA8FF` | `ink-800` | `#1A1A1D` | **7.16:1** | AAA (Pass) |

---

## 2. Primary CTA Button Surfaces (`ink-950` on `signal`)

| Foreground Token | Hex | Background Token | Hex | Measured Ratio | WCAG Result |
| --- | --- | --- | --- | --- | --- |
| `ink-950` | `#0B0B0C` | `signal` | `#FF5A1F` | **6.31:1** | AA (Pass) |
| `ink-950` | `#0B0B0C` | `signal-hover` | `#FF7A3D` | **7.59:1** | AAA (Pass) |

---

## 3. Scoped Light Cream Surfaces (`[data-surface="light"]` / `<LightSection />`)

### Recorded Contrast Adjustments
During audit, raw dark-mode signal text (`#FF5A1F`) on `cream-surface` (`#F3EEE4`) measured **2.70:1** (and **2.46:1** on `#EAE4D8`), failing WCAG AA. Similarly, raw dark-mode functional tokens (`#3DDC97`, `#FFB020`, `#FF4D4D`, `#6AA8FF`) are calibrated for dark ink and fail on light cream.

To preserve visual continuity while passing WCAG AA across all text sizes, `[data-surface="light"]` scopes semantic foreground tokens to calibrated light-surface counterparts while keeping filled primary CTA buttons at `ink-950` on `signal` (**6.31:1**):

| Foreground Token | Hex | Background Token | Hex | Measured Ratio | WCAG Result |
| --- | --- | --- | --- | --- | --- |
| `ink-950` | `#0B0B0C` | `cream-surface` | `#F3EEE4` | **17.01:1** | AAA (Pass) |
| `ink-muted-on-cream` | `#524F49` | `cream-surface` | `#F3EEE4` | **7.06:1** | AAA (Pass) |
| `signal-on-cream` | `#9E2D06` | `cream-surface` | `#F3EEE4` | **6.41:1** | AA (Pass) |
| `success-on-cream` | `#095938` | `cream-surface` | `#F3EEE4` | **7.27:1** | AAA (Pass) |
| `warning-on-cream` | `#734400` | `cream-surface` | `#F3EEE4` | **7.11:1** | AAA (Pass) |
| `danger-on-cream` | `#9B1C15` | `cream-surface` | `#F3EEE4` | **7.06:1** | AAA (Pass) |
| `info-on-cream` | `#1B43B8` | `cream-surface` | `#F3EEE4` | **7.15:1** | AAA (Pass) |
| `ink-950` | `#0B0B0C` | `cream-elevated` | `#EAE4D8` | **15.54:1** | AAA (Pass) |
| `ink-muted-on-cream` | `#524F49` | `cream-elevated` | `#EAE4D8` | **6.45:1** | AA (Pass) |
| `signal-on-cream` | `#9E2D06` | `cream-elevated` | `#EAE4D8` | **5.86:1** | AA (Pass) |
| `success-on-cream` | `#095938` | `cream-elevated` | `#EAE4D8` | **6.64:1** | AA (Pass) |
| `warning-on-cream` | `#734400` | `cream-elevated` | `#EAE4D8` | **6.49:1** | AA (Pass) |
| `danger-on-cream` | `#9B1C15` | `cream-elevated` | `#EAE4D8` | **6.45:1** | AA (Pass) |
| `info-on-cream` | `#1B43B8` | `cream-elevated` | `#EAE4D8` | **6.53:1** | AA (Pass) |
| `signal-on-cream` | `#9E2D06` | `chip-signal-light` (8% tint) | `#E4D5C7` | **5.17:1** | AA (Pass) |
| `success-on-cream` | `#095938` | `chip-success-light` (8% tint) | `#D8D9CB` | **5.89:1** | AA (Pass) |
| `warning-on-cream` | `#734400` | `chip-warning-light` (8% tint) | `#E0D7C7` | **5.76:1** | AA (Pass) |
| `danger-on-cream` | `#9B1C15` | `chip-danger-light` (8% tint) | `#E4D4C8` | **5.66:1** | AA (Pass) |
| `info-on-cream` | `#1B43B8` | `chip-info-light` (8% tint) | `#D9D7D5` | **5.76:1** | AA (Pass) |

---

## 4. Verification Summary

- **Total pairs audited:** `43`
- **Passing WCAG AA (`>= 4.5:1`):** `43 / 43`
- **Failing:** `0`
- **Reproduce command:** `npm run check:contrast`
