# MADMYTH

Engineering foundation for the MADMYTH custom engineering builds & components e-commerce platform (India market, INR currency stored as integer paise, manual UPI QR + admin confirmation for MVP).

## Current Status

- **Phase 0 (Requirements)** & **Phase 1 (Architecture)**: Complete (`docs/architecture/`, `docs/security/`, `docs/development/`).
- **Phase 2 (Project Initialization & Development Environment — M2)**: Foundation initialized. No marketing content, 3D scene, catalogue, cart, checkout, auth UI, or admin UI has been built yet.

## Tech Stack

- **Framework**: Next.js 16 (App Router, `src/` directory), React 19, TypeScript (strict)
- **Styling & UI**: Tailwind CSS v4 (design tokens in `src/styles/tokens.css`), shadcn/ui primitives (`src/components/ui/`), Lucide icons
- **Backend Platform**: Supabase (PostgreSQL, Auth, Storage) via `@supabase/supabase-js` and `@supabase/ssr`
- **Validation**: Zod v4, React Hook Form + `@hookform/resolvers`
- **Testing & Quality**: Vitest, Testing Library, Playwright, ESLint, Prettier (`prettier-plugin-tailwindcss`), GitHub Actions CI + Gitleaks
- **Installed for Future Marketing 3D Phase (unused in Phase 2)**: `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`, `gsap`, `lenis`, `framer-motion`, `zustand` (enforced via ESLint to never enter `(shop)`, `(auth)`, `(account)`, or `(admin)` bundles)

## Local Setup

1. **Prerequisites**: Node.js 22+ (`npm` 10+), plus Docker + Supabase CLI for local Postgres/Auth/Storage.
2. **Install dependencies**:
   ```bash
   npm ci
   ```
3. **Configure environment**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your local or development Supabase URL, anon key, and service-role key. Never reuse production keys in development or preview environments.
4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` (and `http://localhost:3000/dev/ui` in non-production to inspect the 12 shadcn/ui primitives).

## Available Scripts

| Script                 | Description                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run dev`          | Start Next.js dev server on `0.0.0.0:3000`                                                       |
| `npm run build`        | Build production bundle (`NODE_ENV=production next build`)                                       |
| `npm run start`        | Serve production build on `0.0.0.0:3000`                                                         |
| `npm run lint`         | Run ESLint across the repository                                                                 |
| `npm run typecheck`    | Run `tsc --noEmit`                                                                               |
| `npm run test`         | Run Vitest unit tests                                                                            |
| `npm run test:e2e`     | Run Playwright smoke suite against production build                                              |
| `npm run format`       | Format code with Prettier                                                                        |
| `npm run format:check` | Verify Prettier formatting                                                                       |
| `npm run db:types`     | Regenerate `src/types/database.ts` from local Supabase (`supabase gen types typescript --local`) |

## Environments (Dev / Preview / Production)

| Environment           | Supabase Project                                                     | Env Source                  | Notes                                                 |
| --------------------- | -------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------- |
| **Development**       | Local Supabase (`supabase start`) or dedicated `madmyth-dev` project | `.env.local` (gitignored)   | `/dev/ui` enabled; CSP in `Report-Only` mode          |
| **Preview / Staging** | Dedicated `madmyth-staging` Supabase project (or Supabase Branch)    | Hosting Preview env vars    | Never points to production DB or Storage              |
| **Production**        | Dedicated `madmyth-prod` Supabase project                            | Hosting Production env vars | `/dev/ui` returns `404`; MFA enforced for admin roles |

## Architecture & Security References

- `docs/architecture/PRD.md`
- `docs/architecture/TECHNICAL_ARCHITECTURE.md`
- `docs/security/SECURITY_STANDARDS.md`
- `docs/development/DEVELOPMENT_ROADMAP.md`
- `docs/development/CODING_STANDARDS.md`
- `docs/development/MIGRATIONS.md`
- `docs/development/DECISIONS.md`
- `docs/development/DEVELOPMENT_STATUS.md`
