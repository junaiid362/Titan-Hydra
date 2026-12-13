import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  ALL_PRODUCTS,
  hydrateProductRecord,
  type Product,
  type ProductRecord,
} from "@/data/catalog";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-project-id") &&
      !supabaseAnonKey.includes("your-anon-key")
  );
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: false,
      },
    });
  }
  return cachedClient;
}

export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const key =
    serviceKey && !serviceKey.includes("your-service-role-key")
      ? serviceKey
      : supabaseAnonKey!;
  return createClient(supabaseUrl!, key, {
    auth: {
      persistSession: false,
    },
  });
}

/**
 * Fetches all 110 products (100 bottles + 10 tea cups) from Supabase if configured,
 * with graceful fallback to the local deterministic TypeScript catalog.
 */
export async function fetchCatalogProducts(): Promise<{
  products: Product[];
  source: "supabase" | "local";
}> {
  const client = getSupabaseServerClient();
  if (!client) {
    return { products: ALL_PRODUCTS, source: "local" };
  }

  try {
    const { data, error } = await client
      .from("products")
      .select(
        "id, name, category, price, is_tea_cup, bottle_shape, rating, reviews_count, badge, description"
      )
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) {
      return { products: ALL_PRODUCTS, source: "local" };
    }

    const shapePriority: Record<string, number> = {
      stanley: 0,
      home: 1,
      kids: 2,
      gym: 3,
      teacup: 4,
    };

    const hydrated = (data as ProductRecord[])
      .map(hydrateProductRecord)
      .sort(
        (a, b) =>
          (shapePriority[a.bottle_shape] ?? 9) -
            (shapePriority[b.bottle_shape] ?? 9) || a.id.localeCompare(b.id)
      );
    return { products: hydrated, source: "supabase" };
  } catch {
    return { products: ALL_PRODUCTS, source: "local" };
  }
}
