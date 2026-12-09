## Summary

- What changed and why?

## Phase / Milestone

- Phase:
- Related ADR or Requirement ID:

## Security & Scope Checklist

- [ ] No secrets, `.env` files, or credentials committed
- [ ] `SUPABASE_SERVICE_ROLE_KEY` and `lib/supabase/admin.ts` are never imported in client code or `components/`
- [ ] Money values use integer paise (`src/lib/money.ts`) — no floating-point currency math
- [ ] No 3D/GSAP/Lenis imports added outside `(marketing)` / `components/scene`
- [ ] No payment gateway SDKs or Razorpay variables added during MVP

## Verification

- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run test`
- [ ] `npm run build`
