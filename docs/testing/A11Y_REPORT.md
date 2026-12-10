# MADMYTH Accessibility Report (Phase 3 — WCAG 2.2 AA)

**Audit Date:** 2026-12-09  
**Target:** `/dev/design-system` (all Phase 3 brand assets, tokens, primitives, commerce cards, admin widgets, navigation, and scoped `<LightSection />`)  
**Standard:** WCAG 2.0 / 2.1 / 2.2 Level A & AA

---

## 1. Automated Audit Summary

### 1.1 `@axe-core/playwright` Scan (`/dev/design-system`, 1280×900)

Executed via Playwright Chromium (`tests/e2e/design-system.spec.ts`) with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`:

| Metric | Result |
| --- | --- |
| Rules Passed | **36** |
| Critical Violations | **0** |
| Serious Violations | **0** |
| Moderate / Minor Violations | **0** |
| Incomplete (Manual Review) | **2** |
| Inapplicable | **28** |

**Issue Found & Fixed During Audit:**
- Initial axe run flagged 2 serious `color-contrast` violations on `StatusChip` (`success` and `danger`) rendered over `--mm-cream-elevated` cards inside `<LightSection />` (`4.33:1` and `4.46:1` due to 10% tinted alpha overlay).
- **Fix:** Deepened the five `--mm-*-on-cream` tokens in `src/styles/tokens.css`, reduced chip fill tint to `8%`, and added 5 alpha-composited chip checks to `scripts/contrast-audit.mjs`. Re-running axe confirmed **0 violations** across the entire page and `>= 5.17:1` across all light-surface status chips.

### 1.2 Programmatic Token Contrast Audit (`npm run check:contrast`)

- **43 / 43** foreground/background token pairs pass WCAG AA (`>= 4.5:1`), including dark surfaces (`ink-950`, `ink-900`, `ink-800`), primary signal CTAs, cream light sections (`cream-surface`, `cream-elevated`), and alpha-composited status chip fills.
- Full pair-by-pair table: `docs/development/CONTRAST_REPORT.md`.

### 1.3 Font Loading & Layout Stability (Chromium Telemetry)

Measured via `PerformanceObserver` (`layout-shift`) and `document.fonts.ready` on `/dev/design-system`:
- **Cumulative Layout Shift (CLS):** `0` (`< 0.05` budget)
- **Loaded Fonts:** `Geist (100 900)`, `Geist Mono (100 900)` via `next/font/google` (`display: "swap"`)

---

## 2. Automated E2E & Unit Accessibility Verification

| Check | Suite | Result |
| --- | --- | --- |
| Skip-to-content link (`Tab` lands on link targeting `#main-content`) | `tests/e2e/design-system.spec.ts` | PASS |
| Mobile drawer (`360px`) opens, traps focus, closes on `Escape`, restores focus to trigger | `tests/e2e/design-system.spec.ts` | PASS |
| Zero horizontal overflow at `360px`, `768px`, and `1280px` | `tests/e2e/design-system.spec.ts` & `smoke.spec.ts` | PASS |
| Zero admin links in customer navigation | `tests/e2e/design-system.spec.ts` & `components.test.tsx` | PASS |
| `Field` links label, helper, and `role="alert"` error via `aria-describedby` + `aria-invalid` | `tests/unit/components.test.tsx` | PASS |
| `Button` loading sets `disabled` and `aria-busy="true"` | `tests/unit/components.test.tsx` | PASS |
| `StatusChip` renders text label + icon (never colour alone) for all 40 statuses | `tests/unit/components.test.tsx` | PASS |
| `Logo` uses `role="img"` + `aria-label` when standalone and `aria-hidden="true"` when `label=""` | `tests/unit/components.test.tsx` | PASS |
| `Stepper` sets `aria-current="step"` on active step and prevents skipping to future steps | `tests/unit/components.test.tsx` | PASS |

---

## 3. Manual Component Accessibility Checklist

- [x] **Keyboard navigation:** All interactive controls (`Button`, `Input`, `Select`, `Combobox`, `Checkbox`, `RadioGroup`, `Switch`, `Tabs`, `Accordion`, `Dialog`, `Sheet`, `Pagination`, `Stepper`, `QuantityStepper`, `DataTable` sort headers) are reachable and operable via keyboard alone.
- [x] **Focus indicators:** Consistent 2px high-contrast signal focus ring (`focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2`).
- [x] **Touch targets:** Interactive buttons, inputs, tabs, stepper cells, and header icon buttons enforce minimum `44px × 44px` (`min-h-11` / `size-11`).
- [x] **Reduced motion:** `<MotionProvider>` sets `<MotionConfig reducedMotion="user">` globally; `useReducedMotion` defaults to `true` during SSR.
- [x] **Landmarks & heading hierarchy:** Single `<header>`, `<main id="main-content">`, `<footer>`, named `<nav>` landmarks, single `<h1>` per page with sequential `<h2>`–`<h3>` nesting.

---

## 4. Known Environment Limitations (Honest Disclosure)

- **Lighthouse CLI** is not installed in this sandbox container, so full Lighthouse scores could not be executed locally. Real Chromium `CLS` (`0`) and `document.fonts` loading were verified directly via Playwright instead; Lighthouse should be run once deployed to a preview URL or on a local host with Chrome/Lighthouse CLI.
- **Screen reader manual pass** (VoiceOver / NVDA / TalkBack) should be performed on real hardware during Phase 4+ feature integration.
