# MADMYTH Architecture Decision Log (ADRs)

Key engineering decisions frozen during Phase 1 and Phase 2. Do not reverse without updating this log and the Security/Architecture docs.

---

## ADR-001: Manual UPI QR + Admin Confirmation for MVP (No Payment Gateway)
- **Status**: Accepted
- **Decision**: MVP does not integrate Razorpay or any third-party payment gateway SDK. Customers pay via UPI QR / VPA and upload proof; operations staff manually verify and confirm payments.
- **Consequences**: Zero gateway SDKs and zero Razorpay environment variables exist in the codebase. Payment verification logic will sit behind a TypeScript interface in Phase 9 so a gateway can be introduced later without rewriting order flows.

## ADR-002: Strict Route-Group Isolation & 3D Boundary
- **Status**: Accepted
- **Decision**: App Router routes are partitioned into `(marketing)`, `(shop)`, `(auth)`, `(account)`, and `(admin)/admin`. Only `(marketing)` (and future `src/components/scene/*`) may import `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `gsap`, or `lenis`.
- **Consequences**: Enforced at lint time via ESLint `no-restricted-imports` in `eslint.config.mjs`. Commerce, account, and admin bundles stay lean and fast on mobile Indian networks.

## ADR-003: Exact Integer Paise for All Money Values (INR Only)
- **Status**: Accepted
- **Decision**: All monetary values across Postgres (`BIGINT`), API payloads, and UI formatting use exact integer paise (1 INR = 100 paise) via `src/lib/money.ts`. Floating-point currency math is disallowed.
- **Consequences**: Eliminates rounding drift on advance/balance splits, discounts, and reconciliation.

## ADR-004: 3D/Motion Libraries Installed in Phase 2, Unused Until Marketing 3D Phase
- **Status**: Accepted
- **Decision**: Verified React 19-compatible versions (`three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `@react-three/rapier@2.2.0`, `gsap@3.15.1`, `lenis@1.3.30`, `framer-motion@15.0.2`, `zustand@5.1.0`) are pinned in `package.json` now to lock dependency compatibility early, while remaining completely unimported in Phase 2.
- **Consequences**: Zero KB impact on Phase 2 production client chunks (verified in CI).

## ADR-005: Four Isolated Supabase Clients & Service-Role Guardrails
- **Status**: Accepted
- **Decision**: Supabase access is split into `browser.ts` (anon), `server.ts` (cookie SSR), `middleware.ts` (session refresh via `auth.getUser()`), and `admin.ts` (service-role, `import "server-only"`). ESLint blocks importing `admin.ts` or `env.server.ts` in `src/components/**` and `src/hooks/**`, and CI greps `.next/static/` for leaks.
- **Consequences**: Eliminates accidental service-role exposure in client bundles. Coarse route gating lives in the proxy layer; real RBAC stays in Server Components/Actions + PostgreSQL RLS.

## ADR-006: Next.js 16 `src/proxy.ts` Network Boundary
- **Status**: Accepted
- **Decision**: Next.js 16 renamed the root `middleware.ts` convention to `src/proxy.ts` (`export async function proxy(request: NextRequest)`). Session refresh logic remains modularized in `src/lib/supabase/middleware.ts` and is called by `src/proxy.ts`.
- **Consequences**: Avoids Next.js 16 deprecation warnings while keeping the planned `src/lib/supabase/middleware.ts` module structure intact.

## ADR-007: TypeScript Strictness & `exactOptionalPropertyTypes`
- **Status**: Accepted
- **Decision**: `tsconfig.json` enables `strict`, `noImplicitAny`, `strictNullChecks`, and `noUncheckedIndexedAccess`. `exactOptionalPropertyTypes` is intentionally omitted because Radix UI, `react-hook-form`, and Next.js route prop types emit incompatibilities with strict optional undefined assignment.
- **Consequences**: Keeps strict null and indexed-access safety without forcing unsafe type casts around third-party UI primitives.

## ADR-008: Single Canonical `StatusChip` Across All 5 Domains
- **Status**: Accepted
- **Decision**: All 40 domain statuses (`Order`, `Quotation`, `Custom Request`, `Stock`, `Manual UPI Payment`) are strictly typed in `src/types/status.ts` and mapped once in `STATUS_CONFIG_MAP` inside `src/components/ui/status-chip.tsx`. Every status renders both a text label and a Lucide icon (1.5px stroke).
- **Consequences**: Eliminates inconsistent badge colors or missing icon cues across Phases 3–10, and guarantees unit-tested coverage for every domain state.

## ADR-009: Motion Library Ownership Split (Framer Motion UI vs Phase 4 3D/Scroll)
- **Status**: Accepted
- **Decision**: `framer-motion` owns all standard UI micro-interactions via `<MotionProvider>` (`MotionConfig reducedMotion="user"`) and `src/lib/motion/variants.ts`, animating only `transform` and `opacity`. `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `gsap`, and `lenis` remain strictly confined to Phase 4 `(marketing)` / `src/components/scene/*`.
- **Consequences**: Prevents competing animation loops and keeps commerce/account/admin bundles free of 3D libraries (`0` matches in `.next/static/`).

## ADR-010: Automated Design Token & Contrast Enforcement in ESLint & CI
- **Status**: Accepted
- **Decision**: A custom ESLint rule (`madmyth/no-design-token-violations` in `eslint.config.mjs`) paired with `scripts/check-design-tokens.mjs` and `scripts/contrast-audit.mjs` enforces zero hardcoded hex/rgb values, zero `shadow-*`, zero `backdrop-blur`, zero arbitrary `tracking-[...]`/`rounded-[...]`, zero unauthorized gradients, and `>= 4.5:1` WCAG AA contrast across all 43 token pairs.
- **Consequences**: Prevents visual regressions automatically in local dev and CI without relying on manual PR inspection alone.

## ADR-011: Scoped `<LightSection />` Policy (`[data-surface="light"]`)
- **Status**: Accepted
- **Decision**: MADMYTH is dark-first (`ink-950` / `ink-900`). Light warm cream surfaces (`#F3EEE4` / `#EAE4D8`) are activated ONLY via `<LightSection />` (`data-surface="light"`), permitted strictly for the Components marketplace and long-form reading. All foreground and status chip tokens automatically remap to AA-calibrated `*-on-cream` tokens inside `[data-surface="light"]`.
- **Consequences**: Preserves the bench-lamp identity while giving high-density BOM tables and reading pages optimal legibility without duplicating component variants.

## ADR-012: Hairline Separation (Zero Drop Shadows, Zero Glassmorphism)
- **Status**: Accepted
- **Decision**: Elevated surfaces, cards, popovers, dialogs, and drawers are separated strictly with 1px hairline borders (`border-border` / `--mm-line`) and solid fixed-opacity scrims (`bg-overlay` / `--mm-overlay`). `shadow-*` and `backdrop-blur-*` are prohibited across the codebase.
- **Consequences**: Keeps rendering crisp and fast on low-end mobile GPUs while maintaining the technical drafting-instrument aesthetic.

## ADR-013: Persistent `(marketing)` Canvas + Procedural Placeholder Hero Contract
- **Status**: Accepted
- **Decision**: Mount one persistent `<Canvas>` (`ssr: false`, deferred after first paint) inside `src/app/(marketing)/layout.tsx` fading over an SSR `ScenePoster`. Because no artist GLB was delivered prior to Phase 4, render a clearly labelled 6-part procedural ESP32-class placeholder (`pcb`, `mcu`, `antenna`, `headers`, `sensor`, `battery`) behind `HERO_OBJECT` / `HERO_ASSET_CONFIG` in `src/components/scene/scene.config.ts`.
- **Consequences**: First paint and LCP are never blocked by WebGL, and the final human-authored GLB can drop in via `scene.config.ts` with zero engine rewrite.

## ADR-014: Lazy `@react-three/rapier` Physics Confined to Scenes 4 & 5 Only
- **Status**: Accepted
- **Decision**: Load `@react-three/rapier` via `React.lazy` inside an isolated error boundary strictly when `activeSceneId` is `"customization"` (Scene 4) or `"marketplace"` (Scene 5) on High/Medium tiers. Fixed `1/60` timestep, cuboid colliders only, sleeping enabled, deterministic `physicsResetNonce` re-seed on re-entry/reset, and full keyboard/screen-reader UI controls.
- **Consequences**: Zero Rapier WASM overhead on initial load, zero physics on Low/Static tiers, and zero GPU geometry leaks when transitioning back to kinematic scenes.

## ADR-015: Route-Scoped CSP Loosening for WebGL/WASM on `/` Only
- **Status**: Accepted
- **Decision**: Keep strict CSP on all non-marketing routes (`/dev/*`, `/shop/*`, `/account/*`, `/admin/*`, `/api/*`). Enable `allow3dWasm: true` (`'wasm-unsafe-eval'` in `script-src`, `worker-src 'self' blob:`, `connect-src ... blob: data:`) strictly when `pathname === "/"` in `src/lib/supabase/middleware.ts`.
- **Consequences**: Rapier WASM and future Draco/KTX2 workers run cleanly on the 3D homepage without weakening CSP on transactional or admin routes.

## ADR-016: Zero-3D `src/lib/scene-preferences.ts` for Shared Footer `"Reduce 3D"` Toggle
- **Status**: Accepted
- **Decision**: Store the non-sensitive `madmyth:reduce-3d` preference helpers in `src/lib/scene-preferences.ts` with zero 3D dependencies so `Footer` (`src/components/layout/footer.tsx`) can render `<Reduce3dToggle />` without violating ESLint 3D isolation rules or pulling WebGL code into `ShopShell` / `DashboardShell`.
- **Consequences**: Visitors can toggle `"Reduce 3D"` from the footer with immediate persistence across reloads while non-marketing bundles remain 100% free of 3D libraries.

