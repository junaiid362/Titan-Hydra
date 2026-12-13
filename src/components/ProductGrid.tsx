"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, Palette, RotateCcw, Search } from "lucide-react";
import {
  BOTTLE_COLORS,
  type BottleColorId,
  type Product,
} from "@/data/catalog";
import ProductCard from "@/components/ProductCard";
import type { CategoryFilter } from "@/components/Navbar";

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc";

interface ProductGridProps {
  products: Product[];
  activeCategory: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickView: (product: Product, color: BottleColorId) => void;
  dataSource: "supabase" | "local";
}

const PAGE_SIZE = 20;

export default function ProductGrid({
  products,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onQuickView,
  dataSource,
}: ProductGridProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [globalColor, setGlobalColor] = useState<BottleColorId | null>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchQuery, sortBy]);

  const counts = useMemo(() => {
    const waterBottles = products.filter((p) => !p.is_tea_cup);
    return {
      All: waterBottles.length,
      "Stanley-Style": products.filter((p) => p.category === "Stanley-Style")
        .length,
      "Home & Everyday": products.filter(
        (p) => p.category === "Home & Everyday"
      ).length,
      "Kids & School": products.filter((p) => p.category === "Kids & School")
        .length,
      "Gym & Travel": products.filter((p) => p.category === "Gym & Travel")
        .length,
      "Tea Cups": products.filter((p) => p.is_tea_cup).length,
    };
  }, [products]);

  const tabs: Array<{
    id: CategoryFilter;
    label: string;
    count: number;
  }> = [
    { id: "All", label: "All", count: counts.All },
    { id: "Stanley-Style", label: "Stanley-Style", count: counts["Stanley-Style"] },
    { id: "Home & Everyday", label: "Home", count: counts["Home & Everyday"] },
    { id: "Kids & School", label: "Kids & School", count: counts["Kids & School"] },
    { id: "Gym & Travel", label: "Gym & Travel", count: counts["Gym & Travel"] },
    { id: "Tea Cups", label: "Tea Cups", count: counts["Tea Cups"] },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = products.filter((p) => {
      if (activeCategory === "All") {
        return q ? true : !p.is_tea_cup;
      }
      if (activeCategory === "Tea Cups") {
        return p.is_tea_cup;
      }
      return p.category === activeCategory;
    });

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          String(p.price).includes(q)
      );
    }

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price || b.rating - a.rating);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price || b.rating - a.rating);
        break;
      case "rating-desc":
        sorted.sort(
          (a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count
        );
        break;
      case "featured":
      default:
        break;
    }

    return sorted;
  }, [products, activeCategory, searchQuery, sortBy]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  const remainingCount = filteredProducts.length - visibleProducts.length;

  return (
    <section id="catalog" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4A853] uppercase">
              Full Catalog • {dataSource === "supabase" ? "Live Store" : "110 Pieces"}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F5F2EB] sm:text-4xl">
              Explore All 100 Bottles
            </h2>
            <p className="mt-1.5 text-sm text-[#F5F2EB]/55">
              Preview all five matte finishes directly on every bottle card.
            </p>
          </div>

          <div className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-[#D4A853]" />
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent text-xs font-medium text-[#F5F2EB] focus:outline-none"
            >
              <option value="featured" className="bg-[#111113]">
                Sort: Featured
              </option>
              <option value="price-asc" className="bg-[#111113]">
                Price: Low to High
              </option>
              <option value="price-desc" className="bg-[#111113]">
                Price: High to Low
              </option>
              <option value="rating-desc" className="bg-[#111113]">
                Top Rated
              </option>
            </select>
          </div>
        </div>

        {/* Smoked Glass Filter Bar */}
        <div className="glass-surface mt-7 flex flex-col justify-between gap-4 rounded-3xl p-4 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Product categories"
          >
            {tabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-[#F5F2EB] font-semibold text-[#0B0B0C]"
                      : "text-[#F5F2EB]/58 hover:bg-[#F5F2EB]/[0.07] hover:text-[#F5F2EB]"
                  }`}
                >
                  {tab.label}{" "}
                  <span
                    className={
                      active ? "text-[#0B0B0C]/65" : "text-[#F5F2EB]/35"
                    }
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[#F5F2EB]/[0.08] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F5F2EB]/50">
              <Palette className="h-3.5 w-3.5 text-[#D4A853]" />
              Preview All:
            </span>
            <div className="flex items-center gap-1.5">
              {BOTTLE_COLORS.map((c) => {
                const active = globalColor === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setGlobalColor(active ? null : c.id)}
                    title={`Preview all bottles in ${c.name}`}
                    aria-label={`Preview all bottles in ${c.name}`}
                    className={`h-5 w-5 rounded-full border-2 transition-transform hover:scale-115 ${
                      active
                        ? "scale-115 border-[#D4A853] ring-2 ring-[#D4A853]/40"
                        : "border-[#F5F2EB]/25"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
              {globalColor && (
                <button
                  type="button"
                  onClick={() => setGlobalColor(null)}
                  className="ml-1 inline-flex items-center gap-1 rounded-full border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-[#F5F2EB]/75 hover:text-[#F5F2EB]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Mix
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#F5F2EB]/45">
          <span>
            Showing{" "}
            <strong className="text-[#F5F2EB]">{visibleProducts.length}</strong>{" "}
            of{" "}
            <strong className="text-[#F5F2EB]">{filteredProducts.length}</strong>{" "}
            pieces
          </span>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="rounded-full border border-[#D4A853]/45 bg-[#D4A853]/12 px-3 py-1 text-[11px] font-medium text-[#D4A853] hover:bg-[#D4A853]/20"
            >
              Clear search: &ldquo;{searchQuery.trim()}&rdquo; ×
            </button>
          )}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                globalColorOverride={globalColor}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="glass-surface mt-8 flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
            <Search className="h-9 w-9 text-[#F5F2EB]/25" />
            <h3 className="font-display mt-3 text-lg font-bold text-[#F5F2EB]">
              No matching pieces found
            </h3>
            <p className="mt-1 max-w-md text-sm text-[#F5F2EB]/55">
              No TITAN HYDRA products matched &ldquo;{searchQuery}&rdquo; in{" "}
              {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                onCategoryChange("All");
              }}
              className="mt-5 rounded-full bg-[#F5F2EB] px-6 py-2.5 text-xs font-bold tracking-wider text-[#0B0B0C] uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {remainingCount > 0 && (
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="glass-gold font-display rounded-full px-8 py-3.5 text-xs font-bold tracking-[0.14em] text-[#D4A853] uppercase transition-colors hover:bg-[#D4A853] hover:text-[#0B0B0C]"
            >
              Load More ({Math.min(PAGE_SIZE, remainingCount)} of {remainingCount}{" "}
              remaining)
            </motion.button>

            <button
              type="button"
              onClick={() => setVisibleCount(filteredProducts.length)}
              className="glass-surface rounded-full px-6 py-3.5 text-xs font-medium text-[#F5F2EB]/75 transition-colors hover:border-[#F5F2EB]/35 hover:text-[#F5F2EB]"
            >
              View All {filteredProducts.length}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
