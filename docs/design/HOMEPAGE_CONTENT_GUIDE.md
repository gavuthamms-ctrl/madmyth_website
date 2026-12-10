# MADMYTH Homepage Content Guide

All editable marketing copy on `/` lives in one central file: **`src/config/homepage.content.ts`**.

---

## 1. Editing Copy Without Touching Layout or 3D Code

Update strings in `HOMEPAGE_CONTENT` (`src/config/homepage.content.ts`) for:
- **Hero (`hero`):** Eyebrow, headline (`"Your Ideas. Engineered Into Reality."`), supporting sentence, CTA labels, scroll cue.
- **Engineering Universe (`universe`):** Scene 02 copy, spec caption, and 3 hardware callouts.
- **Project Discovery (`discovery`):** Featured projects header + honest empty-state copy.
- **Custom Development (`customization`):** Custom brief pitch, playground hint, reset label, and keyboard/screen-reader alternative summary.
- **Components Marketplace (`marketplace`):** Marketplace header, popular category chips, and honest empty-state copy.
- **How MADMYTH Works (`process`):** 6 ordered steps (`01 Explore` → `06 Deliver`).
- **Trust & Quality (`trust`):** 3 bench QA checks + honest verified-reviews empty state.
- **Editorial Bands:** `whyMadmyth` (4 pillars), `technologies` (6 hardware ecosystems), and `faq` (factual MVP answers).
- **Conclusion (`conclusion`):** Tagline (`"Imagine. Customize. Build."`), final CTA headline, and button labels.

---

## 2. Owner Placeholders Pending Final Operational Approval

Two FAQ items in `HOMEPAGE_CONTENT.faq.items` contain explicit `[Owner placeholder: ...]` markers where legal/logistics details are not yet finalized:
1. **Shipping timelines & courier partners** (Item 4)
2. **Approved cancellation / refund / warranty SLA window** (Item 5)

Replace those markers directly in `src/config/homepage.content.ts` once legal and dispatch policies are approved.

---

## 3. Honesty & Anti-Fake-Data Policy

- Never add synthetic testimonials, star counts, customer counts, delivery promises, or partner logos.
- `src/lib/data/homepage.ts` loads only real `is_published = true` rows from Supabase (`projects`, `components`, `reviews`) using the public anon key and RLS.
- When 0 rows are published (or before dev migrations are applied), the homepage renders honest `EmptyState` cards automatically.

---

## 4. Placeholder Static Posters

The 8 PNG files in `public/posters/scene-*.png` are **procedural placeholder captures** generated from the Phase 4 procedural ESP32-class board. Replace them with final artist renders (same filenames, `<= 120 KB` each, dark `#0B0B0C` edge blend) when the final GLB is delivered.
