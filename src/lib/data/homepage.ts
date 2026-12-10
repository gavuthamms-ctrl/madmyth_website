import { createClient } from "@supabase/supabase-js";

import type { StockStatus } from "@/types/status";

export interface HomepageProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  difficulty: string;
  pricePaise: number;
  availability: StockStatus;
  imageSrc?: string;
}

export interface HomepageComponentItem {
  id: string;
  sku: string;
  slug: string;
  name: string;
  pricePaise: number;
  availability: StockStatus;
  imageSrc?: string;
}

export interface HomepageReviewItem {
  id: string;
  rating: number;
  body: string;
  createdAt: string;
}

export interface HomepageDataBundle {
  projects: HomepageProjectItem[];
  components: HomepageComponentItem[];
  reviews: HomepageReviewItem[];
}

function mapAvailabilityMode(mode: unknown): StockStatus {
  switch (mode) {
    case "in_stock":
      return "Physically available";
    case "supplier_confirmed":
      return "Supplier-confirmed";
    case "made_to_order":
      return "Made-to-order";
    case "unavailable":
      return "Temporarily unavailable";
    default:
      return "Made-to-order";
  }
}

function isSafeImagePath(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    (value.startsWith("/") || value.startsWith("https://"))
  );
}

function asNonNegativeInt(value: unknown): number {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) && num >= 0 ? Math.round(num) : 0;
}

/**
 * Read-only server-side loader for published homepage projects, components, and reviews.
 *
 * SECURITY & RESILIENCE:
 * - Uses ONLY NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY (strictly public RLS).
 * - Never exposes supplier cost, margin, or unpublished/archived records.
 * - Gracefully returns empty arrays on unmigrated tables (PGRST205), timeout, or 0 rows
 *   so the UI always displays honest empty states with zero synthetic placeholder records.
 */
export async function loadHomepagePublicData(): Promise<HomepageDataBundle> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return { projects: [], components: [], reviews: [] };
  }

  try {
    const supabase = createClient(url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) =>
          fetch(input, {
            ...init,
            signal: AbortSignal.timeout(2200),
          }),
      },
    });

    const [projectsRes, componentsRes, reviewsRes] = await Promise.all([
      supabase
        .from("projects")
        .select(
          "id, slug, title, summary, difficulty, price_paise, availability_mode, primary_image_path",
        )
        .eq("is_published", true)
        .is("archived_at", null)
        .order("created_at", { ascending: false })
        .limit(6),
      supabase
        .from("components")
        .select("id, sku, slug, name, price_paise, availability_mode, primary_image_path")
        .eq("is_published", true)
        .is("archived_at", null)
        .order("created_at", { ascending: false })
        .limit(8),
      supabase
        .from("reviews")
        .select("id, rating, body, created_at")
        .eq("is_published", true)
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

    const rawProjects: unknown[] = Array.isArray(projectsRes.data) ? projectsRes.data : [];
    const projects: HomepageProjectItem[] = rawProjects
      .filter(
        (row): row is Record<string, unknown> =>
          typeof row === "object" &&
          row !== null &&
          typeof (row as Record<string, unknown>).id === "string" &&
          typeof (row as Record<string, unknown>).title === "string",
      )
      .map((row) => ({
        id: String(row.id),
        slug: typeof row.slug === "string" ? row.slug : String(row.id),
        title: String(row.title),
        summary: typeof row.summary === "string" ? row.summary : "",
        difficulty: typeof row.difficulty === "string" ? row.difficulty : "intermediate",
        pricePaise: asNonNegativeInt(row.price_paise),
        availability: mapAvailabilityMode(row.availability_mode),
        imageSrc: isSafeImagePath(row.primary_image_path) ? row.primary_image_path : undefined,
      }));

    const rawComponents: unknown[] = Array.isArray(componentsRes.data) ? componentsRes.data : [];
    const components: HomepageComponentItem[] = rawComponents
      .filter(
        (row): row is Record<string, unknown> =>
          typeof row === "object" &&
          row !== null &&
          typeof (row as Record<string, unknown>).id === "string" &&
          typeof (row as Record<string, unknown>).name === "string",
      )
      .map((row) => ({
        id: String(row.id),
        sku: typeof row.sku === "string" ? row.sku : "MM-PART",
        slug: typeof row.slug === "string" ? row.slug : String(row.id),
        name: String(row.name),
        pricePaise: asNonNegativeInt(row.price_paise),
        availability: mapAvailabilityMode(row.availability_mode),
        imageSrc: isSafeImagePath(row.primary_image_path) ? row.primary_image_path : undefined,
      }));

    const rawReviews: unknown[] = Array.isArray(reviewsRes.data) ? reviewsRes.data : [];
    const reviews: HomepageReviewItem[] = rawReviews
      .filter(
        (row): row is Record<string, unknown> =>
          typeof row === "object" &&
          row !== null &&
          typeof (row as Record<string, unknown>).id === "string" &&
          typeof (row as Record<string, unknown>).body === "string",
      )
      .map((row) => ({
        id: String(row.id),
        rating: Math.min(5, Math.max(1, asNonNegativeInt(row.rating))),
        body: String(row.body),
        createdAt: typeof row.created_at === "string" ? row.created_at.slice(0, 10) : "",
      }));

    return { projects, components, reviews };
  } catch {
    return { projects: [], components: [], reviews: [] };
  }
}
