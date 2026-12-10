# MADMYTH Development Status

## Milestone Summary

| Phase | Milestone | Status | Notes |
| --- | --- | --- | --- |
| Phase 0 | Requirements & PRD | Complete | `docs/architecture/PRD.md` |
| Phase 1 | Technical Architecture, DB Schema & Security Standards | Complete | `docs/architecture/TECHNICAL_ARCHITECTURE.md`, `docs/security/SECURITY_STANDARDS.md`, SQL materialized in `supabase/migrations/` |
| Phase 2 | Project Initialization & Development Environment (M2) | Complete (tagged `phase-2-complete` on `main`) | Next.js 16, TypeScript strict, Tailwind v4 tokens, 12 shadcn/ui primitives, 4 Supabase clients, Zod env, security headers/CSP, Vitest, Playwright, CI/Gitleaks |
| Phase 3 | Brand Identity & Design System (M3) | Complete (tagged `phase-3-complete` on `main`) | Hand-built SVG wordmark/mark + metadata/OG/PWA icons, WCAG AA token system (43/43 pairs), automated lint/CI enforcement, full component library + 40-status `StatusChip`, motion primitives, `/dev/design-system` showcase, Vitest + Playwright/Axe WCAG 2.2 AA (0 violations, CLS 0), and design/component/asset/a11y docs |
| Phase 4 | Homepage & 3D Interactive Scene (M4) | Complete (`feature/phase-4-3d-homepage`) | Single persistent `(marketing)` `<Canvas>` (`ssr: false`, poster-to-canvas fade), 4-tier quality resolver + Footer `"Reduce 3D"` toggle, 6-part procedural ESP32-class placeholder board behind artist GLB drop-in contract, Lenis -> GSAP ScrollTrigger -> Zustand -> `useFrame` scroll pipeline, lazy `@react-three/rapier` Scenes 4–5 workbench (snap/settle/deterministic reset), all 8 scenes + homepage sections + read-only DB loader with honest empty states, route-scoped CSP (`/` only), 8 captured placeholder posters, Vitest + Playwright/Axe tests, and Phase 4 docs |

## Open Environment & Asset Items (Non-Code)
- Run `npx supabase start && npx supabase db reset && npm run db:types` on a machine with Docker + Supabase CLI (or push `supabase/migrations/` to the linked dev project) to create the public catalogue tables and generate `src/types/database.ts`. Until migrated, the homepage gracefully displays honest empty states for Featured Projects, Components, and Verified Reviews.
- Replace the procedural placeholder board (`HERO_ASSET_CONFIG.sourceMode = "procedural-placeholder"`) and placeholder posters (`public/posters/scene-*.png`) once the human-authored `public/models/hero-board.glb` and final renders are delivered per `docs/design/ASSET_REQUIREMENTS.md` and `docs/design/SCENE_CONFIG_GUIDE.md`.
- Finalize the two `[Owner placeholder]` FAQ answers in `src/config/homepage.content.ts` (shipping courier policy & refund/warranty SLA window).
- Create separate Supabase projects (`staging`, `prod`) in addition to the connected dev project, and rotate any dev secret keys shared in chat.
- Run Lighthouse mobile/desktop audit against a deployed preview or machine with Chrome/Lighthouse CLI installed (Lighthouse CLI is not installed in this sandbox container; real Chromium FP/FCP/LCP/CLS, frame-time, `renderer.info` leak check, and bundle isolation were verified via Playwright + Next.js production build).
