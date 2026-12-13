"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product, ProductCategory } from "@/data/catalog";
import BottlePreview, { TitanHydraCrest } from "@/components/BottlePreview";

export type CategoryFilter = "All" | ProductCategory;

interface NavbarProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  onQuickView: (product: Product) => void;
}

const QUICK_LINKS: Array<{ label: string; category: CategoryFilter }> = [
  { label: "All Bottles", category: "All" },
  { label: "Stanley-Style", category: "Stanley-Style" },
  { label: "Home", category: "Home & Everyday" },
  { label: "Kids & School", category: "Kids & School" },
  { label: "Gym & Travel", category: "Gym & Travel" },
  { label: "Tea Cups", category: "Tea Cups" },
];

export default function Navbar({
  products,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory,
  onQuickView,
}: NavbarProps) {
  const {
    totalItemCount,
    hasWaterBottle,
    freeTeaCup,
    badgeBounceKey,
    setIsCartOpen,
  } = useCart();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const dropdownResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          String(p.price).includes(q)
      )
      .slice(0, 6);
  }, [products, searchQuery]);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchFocused(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleCategoryClick = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleViewAllSearchResults = () => {
    setIsSearchFocused(false);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const needsFreeCupPick = hasWaterBottle && !freeTeaCup;

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Flagship Brand Monogram & Wordmark */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Labour Bottles flagship home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A853]/35 bg-[#F5F2EB]/[0.05] backdrop-blur-md transition-colors duration-200 group-hover:border-[#D4A853]">
            <svg viewBox="0 0 80 60" className="h-8 w-8" aria-hidden="true">
              <TitanHydraCrest cx={40} cy={32} scale={1.04} />
            </svg>
          </div>
          <div className="leading-none">
            <span className="font-display block text-sm font-bold tracking-[0.2em] text-[#F5F2EB] uppercase sm:text-base">
              Labour <span className="text-[#D4A853]">Bottles</span>
            </span>
            <span className="mt-1 block text-[9px] font-medium tracking-[0.28em] text-[#F5F2EB]/45 uppercase">
              TITAN HYDRA Flagship
            </span>
          </div>
        </a>

        {/* Smoked Glass Search Bar */}
        <div ref={searchWrapRef} className="relative mx-auto flex-1 max-w-xl">
          <div
            className={`flex items-center rounded-full border bg-[#F5F2EB]/[0.05] px-4 py-2.5 backdrop-blur-xl transition-all duration-200 ${
              isSearchFocused
                ? "border-[#D4A853]/70 bg-[#F5F2EB]/[0.08]"
                : "border-[#F5F2EB]/12 hover:border-[#F5F2EB]/25"
            }`}
          >
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#F5F2EB]/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search Stanley-Style, Gym, Kids, Home bottles or Tea Cups..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/38 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="ml-2 rounded-full p-1 text-[#F5F2EB]/50 transition-colors hover:bg-[#F5F2EB]/10 hover:text-[#F5F2EB]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Live Search Dropdown */}
          <AnimatePresence>
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16 }}
                className="glass-surface-strong absolute right-0 left-0 top-full z-50 mt-2.5 overflow-hidden rounded-2xl bg-[#0F0F11]/92"
              >
                {dropdownResults.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between border-b border-[#F5F2EB]/[0.08] px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-[#F5F2EB]/45 uppercase">
                      <span>Catalog Matches</span>
                      <span className="text-[#D4A853]">
                        {dropdownResults.length} shown
                      </span>
                    </div>
                    <ul className="divide-y divide-[#F5F2EB]/[0.06]">
                      {dropdownResults.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setIsSearchFocused(false);
                              onQuickView(item);
                            }}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#F5F2EB]/[0.06]"
                          >
                            <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#F5F2EB]/10 bg-[#101012]">
                              <BottlePreview
                                shape={item.bottle_shape}
                                color={item.defaultColor}
                                size="sm"
                                className="h-12 w-10"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-[#F5F2EB]">
                                {item.name}
                              </p>
                              <div className="mt-0.5 flex items-center gap-2 text-xs text-[#F5F2EB]/45">
                                <span>{item.category}</span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1 text-[#F5F2EB]/75">
                                  <Star className="h-3 w-3 fill-[#D4A853] text-[#D4A853]" />
                                  {item.rating.toFixed(1)}
                                </span>
                              </div>
                            </div>
                            <div className="shrink-0 text-right">
                              <p className="font-display text-sm font-semibold text-[#F5F2EB] tabular-nums">
                                Rs. {item.price}
                              </p>
                              {item.is_tea_cup && (
                                <span className="text-[10px] font-medium text-[#D4A853]">
                                  Complimentary w/ Bottle
                                </span>
                              )}
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleViewAllSearchResults}
                      className="flex w-full items-center justify-center border-t border-[#F5F2EB]/[0.08] bg-[#F5F2EB]/[0.03] py-2.5 text-xs font-semibold tracking-[0.14em] text-[#D4A853] uppercase transition-colors hover:bg-[#D4A853]/12"
                    >
                      View all results in catalog →
                    </button>
                  </>
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-[#F5F2EB]/55">
                    No TITAN HYDRA pieces matched &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handleContactClick}
            className="hidden items-center gap-1.5 rounded-full border border-[#F5F2EB]/12 bg-[#F5F2EB]/[0.04] px-4 py-2 text-xs font-medium text-[#F5F2EB]/80 backdrop-blur-md transition-all hover:border-[#D4A853]/60 hover:text-[#F5F2EB] md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4A853]" />
            Contact
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-xl transition-all ${
              needsFreeCupPick
                ? "border-[#D4A853] bg-[#D4A853]/15 text-[#F5F2EB]"
                : "border-[#F5F2EB]/16 bg-[#F5F2EB]/[0.06] text-[#F5F2EB] hover:border-[#D4A853]/70 hover:bg-[#F5F2EB]/[0.1]"
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-[#D4A853]" />
            <span className="hidden sm:inline">Bag</span>

            {needsFreeCupPick && (
              <span className="hidden items-center gap-1 rounded-full bg-[#D4A853] px-2 py-0.5 text-[10px] font-bold text-[#0B0B0C] lg:inline-flex">
                <Gift className="h-3 w-3" />
                FREE CUP
              </span>
            )}

            <motion.span
              key={badgeBounceKey}
              initial={{ scale: 0.6 }}
              animate={{ scale: [1.3, 0.92, 1] }}
              transition={{ duration: 0.35 }}
              className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D4A853] px-1.5 text-[11px] font-bold text-[#0B0B0C] tabular-nums"
            >
              {totalItemCount}
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.05] text-[#F5F2EB]/80 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Editorial Category Strip */}
      <nav
        aria-label="Category quick links"
        className="hidden border-t border-[#F5F2EB]/[0.07] bg-[#F5F2EB]/[0.015] md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-8">
          <div className="flex items-center gap-1.5">
            {QUICK_LINKS.map((link) => {
              const active = activeCategory === link.category;
              return (
                <button
                  key={link.category}
                  type="button"
                  onClick={() => handleCategoryClick(link.category)}
                  className={`rounded-full px-3.5 py-1 text-xs font-medium tracking-wide transition-all ${
                    active
                      ? "border border-[#D4A853]/55 bg-[#D4A853]/14 text-[#D4A853]"
                      : "text-[#F5F2EB]/55 hover:bg-[#F5F2EB]/[0.06] hover:text-[#F5F2EB]"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-4 text-xs text-[#F5F2EB]/45">
            <span className="inline-flex items-center gap-1.5 text-[#D4A853]">
              <Gift className="h-3.5 w-3.5" />
              Complimentary Tea Cup w/ Every Bottle
            </span>
            <span className="text-[#F5F2EB]/15">|</span>
            <span>
              Concierge: <strong className="text-[#F5F2EB]">0000</strong>
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#F5F2EB]/[0.08] bg-[#0B0B0C]/90 backdrop-blur-2xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-4">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.category}
                  type="button"
                  onClick={() => handleCategoryClick(link.category)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-medium ${
                    activeCategory === link.category
                      ? "border-[#D4A853]/65 bg-[#D4A853]/14 text-[#D4A853]"
                      : "border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.04] text-[#F5F2EB]/75"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleContactClick}
                className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.05] px-3 py-2.5 text-xs font-medium text-[#F5F2EB]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4A853]" />
                Contact Showroom (0000 • XYZ)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
