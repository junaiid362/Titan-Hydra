import React from "react";
import { fetchCatalogProducts } from "@/lib/supabase";
import Storefront from "@/components/Storefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, source } = await fetchCatalogProducts();
  return <Storefront products={products} dataSource={source} />;
}
