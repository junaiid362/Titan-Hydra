import { NextResponse } from "next/server";
import { fetchCatalogProducts } from "@/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.trim().toLowerCase();

  const { products, source } = await fetchCatalogProducts();

  let filtered = products;
  if (category && category !== "All") {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  return NextResponse.json({
    source,
    total: filtered.length,
    products: filtered,
  });
}
