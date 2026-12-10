# MADMYTH Component Library Reference

Every component below is built strictly on MADMYTH design tokens (`src/styles/tokens.css`), passes `madmyth/no-design-token-violations`, enforces 44px minimum touch targets on interactive controls, and uses 1px hairlines instead of shadows or blur.

Live interactive showcase (dev-only; returns `404` in production): **`/dev/design-system`** (`/dev/ui` redirects here in dev).

---

## 1. Brand & Visual Language (`src/components/brand/`)

| Component | Purpose | Key Props | Accessibility | Do Not Use For |
| --- | --- | --- | --- | --- |
| `<Logo />` | Hand-built SVG wordmark, compact "M" mark, or mark+wordmark lockup. | `variant` (`primary \| inverse \| mono \| accent`), `kind` (`wordmark \| mark \| lockup`), `size` (`sm \| md \| lg`), `label` | `role="img"` + `aria-label` by default. Pass `label=""` inside a labelled `<Link>` so screen readers do not announce "MADMYTH" twice. | Raster PNGs or stretched aspect ratios; never recolour with arbitrary fills. |
| `<Icon />` | Thin wrapper around `lucide-react` enforcing 1.5px stroke and consistent sizing. | `icon` (`LucideIcon`), `size` (`sm: 16px \| md: 20px \| lg: 24px`), `label?` | `aria-hidden="true"` when decorative (`label` omitted); `role="img"` + `aria-label` when standalone. | Mixing icon sets or arbitrary stroke widths. |
| Technical SVGs | `SchematicFragment`, `SignalWaveform`, `LeaderCallout`, `BoardOutline`, `TechnicalGridPattern`. | `className`, `label?` (`LeaderCallout` accepts `title`, `spec`) | Decorative (`aria-hidden="true"`) unless meaningful context is provided. | Replacing real product photography or 3D hardware renders. |

---

## 2. Core UI Primitives (`src/components/ui/`)

| Component | Purpose | Key Props / Variants | States & A11y | Where NOT to Use |
| --- | --- | --- | --- | --- |
| `Button` | Primary interactive action trigger. | `variant` (`primary \| secondary \| ghost \| destructive \| link`), `size` (`default \| sm \| lg \| icon`), `loading`, `asChild` | `disabled`, `aria-busy={loading}`, 44px min height, visible signal focus ring. | More than 1–2 `primary` (signal orange) buttons per viewport. |
| `Input` / `Textarea` | Text and multi-line form inputs. | Standard HTML props | Hairline border, signal focus ring, `aria-invalid` danger border, `disabled`. | Unlabelled standalone inputs (always wrap in `Field` or `Form`). |
| `Field` | Server-Component-compatible field wrapper (no `react-hook-form` required). | `id`, `label`, `helperText`, `error`, `required`, render-prop `children` | Links `htmlFor`, `aria-describedby` (helper + error IDs), `aria-invalid`, and `role="alert"` on errors. | Complex multi-field validation forms where `Form` + `react-hook-form` is active. |
| `Form` | `react-hook-form` accessible context primitives (`FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`). | Standard `react-hook-form` controller props | Auto-wires `aria-describedby` and `aria-invalid`. | Simple filter bars or stateless readouts. |
| `Select` | Radix Select dropdown with hairline popover (no shadow). | `SelectTrigger`, `SelectContent`, `SelectItem`, `SelectValue` | Full keyboard navigation, focus ring, 44px trigger height. | Long searchable lists (use `Combobox` instead). |
| `Combobox` | Searchable filterable listbox for BOMs, component SKUs, and categories. | `options`, `value`, `onValueChange`, `placeholder`, `searchPlaceholder`, `emptyText`, `invalid` | `role="combobox"`, `aria-expanded`, `aria-controls`, ArrowUp/Down/Enter/Escape keyboard support. | 2–4 static choices (use `RadioGroup` or `Select`). |
| `Checkbox` / `RadioGroup` / `Switch` | Radix selection and toggle controls. | Standard Radix props | 44px hit-area wrappers recommended; signal active indicator and focus ring. | Navigational tabs (use `Tabs`). |
| `Dialog` / `Sheet` | Modal dialog and side/full-screen drawer (`top \| right \| bottom \| left \| full`). | Radix Dialog props; `SheetContent` supports `side` & `closeLabel` | Solid `bg-overlay` scrim (no `backdrop-blur`), focus trap, `Escape` closes and returns focus to trigger. | Non-blocking confirmations (use Sonner toast). |
| `Tabs` / `Accordion` / `Tooltip` | Radix disclosure & contextual primitives. | Standard Radix props; wrap tooltips in `TooltipProvider` | Full WAI-ARIA keyboard patterns (`Arrow` keys, `Home`/`End`, `Escape`). | Critical pricing/checkout terms hidden inside tooltips. |
| `Badge` | Neutral/accent compact metadata pill. | `variant` (`default \| secondary \| outline \| signal`) | Non-interactive metadata only. | Domain statuses (always use `StatusChip`). |
| `StatusChip` | **Single canonical status chip across all 5 MADMYTH domains (40 statuses).** | `status: DomainStatus` (`OrderStatus \| QuotationStatus \| CustomRequestStatus \| StockStatus \| ManualUpiPaymentStatus`) | Always renders **text label + icon** (`STATUS_CONFIG_MAP`) and `data-status-tone`; passes AA on both dark and light surfaces. | Generic tags or categories (use `Badge`). |
| `Stepper` | Multi-step progress indicator (exports 6-step `CUSTOM_PROJECT_BUILDER_STEPS`). | `steps`, `currentStep`, `onStepSelect?`, `ariaLabel` | `<nav>` + `<ol>` with `aria-current="step"`; only completed/active steps are interactive buttons. | Horizontal page tabs. |
| `Breadcrumb` / `Pagination` | Hierarchy trail and list pagination. | `items` / `page`, `totalPages`, `onPageChange` | `aria-label="Breadcrumb"`, `aria-current="page"`, 44px button targets. | Step-by-step wizards (use `Stepper`). |
| `Table` | Semantic responsive table shell with horizontal scroll wrapper. | `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` | Tabular numerals ready; hairline row dividers. | Sortable/filterable admin lists (use `DataTable<T>`). |
| `Spinner` / `Progress` / `Skeleton` | Loading feedback primitives. | `size`, `label` / `value`, `max` | `role="status"` (`Spinner`), `role="progressbar"` + `aria-valuenow` (`Progress`), `aria-hidden` (`Skeleton`). | Blocking full-page overlays during quick inline actions. |
| `Avatar` | Monogram/photo user badge. | `src?`, `alt`, `fallback`, `size` | Explicit `alt` or initials fallback. | Product thumbnails. |
| `Feedback States` | `EmptyState`, `ErrorState`, `SuccessState`, `PartialFailureState`, `LoadingBlock`. | `title`, `description`, `action?`, `retry?` | Plain voice copy (zero sarcasm in errors), `role="alert"` on error/partial states, `role="status"` on loading/success. | Marketing banners. |
| `Sonner` (`Toaster`) | Non-blocking toast notifications mounted in root layout. | `toast()`, `toast.success()`, `toast.error()` | Tokenized hairline border (`border-border`), zero drop shadow. | Blocking legal or payment confirmations. |

---

## 3. Layout, Navigation & Shells (`src/components/layout/`, `src/components/navigation/`)

- **`Container`**: Max width `1440px` with `24px` mobile / `48px` desktop padding.
- **`Section`**: Consistent vertical rhythm (`sm \| md \| lg`) with optional hairline divider.
- **`Grid` / `Stack`**: Responsive CSS grid (`cols: 1..4`) and flex stack helpers.
- **`PageHeader`**: Standardized eyebrow, `<h1>`, lead copy (`.measure-body`), optional breadcrumb, and right-aligned actions slot.
- **`LightSection`**: Sets `data-surface="light"` to activate the warm cream palette (`#F3EEE4` / `#EAE4D8`). **Policy:** Use ONLY for the Components marketplace and long-form reading.
- **`SiteHeader`**: Sticky header with Skip-to-Content link (`#main-content`), desktop nav, full-screen mobile `<Sheet />`, `IntersectionObserver` scroll state (`transparentOverHero`), disabled "Coming soon" markers for unbuilt routes, and **strictly zero admin links**.
- **`Footer`**: Multi-column footer (brand summary, navigation, categories, support, legal/social) with optional engineering-wit sign-off.
- **`MarketingShell` / `ShopShell` / `DashboardShell` (`AdminShell`)**: Composable page shells enforcing `<main id="main-content">` landmark hygiene.

---

## 4. Commerce Components (`src/components/commerce/`)

> **Security Policy:** Zero `supplierCost`, `procurementCost`, or `margin` fields exist in any customer-facing commerce type or component.
> **Payment Policy:** Manual UPI QR + admin confirmation only (zero payment gateway badges or Razorpay branding).

- **`PriceDisplay`**: Formats integer paise (`1 INR = 100 paise`) via `src/lib/money.ts` in Indian Rupee grouping (`₹1,249`, `₹2,50,000`) using `tabular-nums`.
- **`QuantityStepper`**: Accessible `- / value / +` control (`role="group"`, `aria-live="polite"`, 44px buttons, min/max clamping).
- **`AvailabilityBadge`**: Typed wrapper over `StatusChip` accepting `StockStatus`.
- **Presentational Cards:** `ProjectCard`, `ComponentCard`, `RequestCard`, `QuotationCard`, `OrderCard` — strictly presentational, accepting typed props with zero data-fetching side effects.

---

## 5. Admin & Data Display (`src/components/data-display/`)

- **`DataTable<T>`**: Dense sortable, filterable table with row selection, loading skeleton, and empty state.
- **`StatCard`**: Compact metric card with tabular mono value and optional delta note.
- **`KeyValueList`**: Aligned specification / order metadata grid (`<dl>`).
- **`Timeline`**: Vertical chronological event list (`<ol>`) for order, quotation, and manual UPI verification history.
- **`FileUploadShell`**: Presentational dropzone + file list + progress indicator (wiring to Supabase Storage happens in later phases).
- **`ProvisionalEstimate`**: Custom Project Builder range readout explicitly labelled **"Estimate, not a final quotation"**.

---

## 6. Motion Primitives (`src/components/motion/`, `src/lib/motion/`, `src/hooks/`)

- **`MotionProvider`**: Wraps the app in `<MotionConfig reducedMotion="user">`.
- **`useReducedMotion`**: SSR-safe `useSyncExternalStore` hook for `prefers-reduced-motion: reduce`.
- **`variants.ts`**: `fadeVariants`, `fadeUpVariants`, `scaleInVariants`, `staggerListVariants`, `staggerItemVariants` (opacity + transform only).
