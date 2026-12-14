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
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);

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
      const target = e.target as Node;
      const inDesktop = desktopSearchRef.current?.contains(target);
      const inMobile = mobileSearchRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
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

  const renderSearchDropdown = () => (
    <AnimatePresence>
      {isSearchFocused && searchQuery.trim().length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.16 }}
          className="glass-surface-strong absolute right-0 left-0 top-full z-50 mt-2 overflow-hidden rounded-2xl bg-[#0D0D10]/96"
        >
          {dropdownResults.length > 0 ? (
            <>
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
                <span>Catalog Matches</span>
                <span className="text-white/80">
                  {dropdownResults.length} shown
                </span>
              </div>
              <ul className="max-h-[60vh] divide-y divide-white/[0.06] overflow-y-auto">
                {dropdownResults.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchFocused(false);
                        onQuickView(item);
                      }}
                      className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#101012]">
                        <BottlePreview
                          shape={item.bottle_shape}
                          color={item.defaultColor}
                          size="sm"
                          className="h-12 w-10"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {item.name}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-white/45">
                          <span className="truncate">{item.category}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-white/75">
                            <Star className="h-3 w-3 fill-[#E62429] text-[#E62429]" />
                            {item.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-display text-sm font-semibold text-white tabular-nums">
                          Rs. {item.price}
                        </p>
                        {item.is_tea_cup && (
                          <span className="text-[10px] font-medium text-[#E62429]">
                            Free w/ Bottle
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
                className="flex w-full items-center justify-center border-t border-white/[0.08] bg-white/[0.03] py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#E62429]"
              >
                View all results in catalog →
              </button>
            </>
          ) : (
            <div className="px-4 py-6 text-center text-sm text-white/55">
              No TITAN HYDRA pieces matched &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <header className="glass-nav sticky top-0 z-40 w-full">
      {/* Main Row: Mobile-safe compact spacing so it NEVER overflows 320px+ screens */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3.5 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <a
          href="#top"
          className="group flex min-w-0 shrink-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          aria-label="Labour Bottles flagship home"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] backdrop-blur-md transition-colors duration-200 group-hover:border-[#E62429] sm:h-10 sm:w-10">
            <svg viewBox="0 0 80 60" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
              <TitanHydraCrest cx={40} cy={32} scale={1.04} />
            </svg>
          </div>
          <div className="leading-none">
            <span className="font-display flex items-center gap-1.5 text-[13px] font-bold tracking-[0.14em] text-white uppercase sm:text-base sm:tracking-[0.2em]">
              Labour Bottles
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#E62429]" />
            </span>
            <span className="mt-1 block text-[8px] font-medium tracking-[0.22em] text-white/45 uppercase sm:text-[9px] sm:tracking-[0.28em]">
              TITAN HYDRA Flagship
            </span>
          </div>
        </a>

        {/* Desktop Search Bar (hidden on mobile; mobile gets full-width row below!) */}
        <div
          ref={desktopSearchRef}
          className="relative mx-auto hidden min-w-0 flex-1 max-w-xl md:block"
        >
          <div
            className={`flex items-center rounded-full border bg-white/[0.05] px-4 py-2.5 backdrop-blur-xl transition-all duration-200 ${
              isSearchFocused
                ? "border-white/45 bg-white/[0.08]"
                : "border-white/12 hover:border-white/25"
            }`}
          >
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-white/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              placeholder="Search Stanley-Style, Gym, Kids, Home bottles or Tea Cups..."
              aria-label="Search products"
              className="min-w-0 w-full bg-transparent text-sm text-white placeholder-white/38 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="ml-2 rounded-full p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          {renderSearchDropdown()}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleContactClick}
            className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-md transition-all hover:border-white/35 hover:text-white md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#E62429]" />
            Contact
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className={`relative inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold backdrop-blur-xl transition-all sm:gap-2 sm:px-4 ${
              needsFreeCupPick
                ? "border-[#E62429] bg-[#E62429]/15 text-white"
                : "border-white/16 bg-white/[0.06] text-white hover:border-white/40 hover:bg-white/[0.1]"
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-white" />
            <span className="hidden sm:inline">Bag</span>

            {needsFreeCupPick && (
              <span className="hidden items-center gap-1 rounded-full bg-[#E62429] px-2 py-0.5 text-[10px] font-bold text-white lg:inline-flex">
                <Gift className="h-3 w-3" />
                FREE CUP
              </span>
            )}

            <motion.span
              key={badgeBounceKey}
              initial={{ scale: 0.6 }}
              animate={{ scale: [1.3, 0.92, 1] }}
              transition={{ duration: 0.35 }}
              className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E62429] px-1.5 text-[11px] font-bold text-white tabular-nums"
            >
              {totalItemCount}
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.05] text-white/80 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Dedicated Full-Width Mobile Search Row (16px input text prevents iOS auto-zoom!) */}
      <div
        ref={mobileSearchRef}
        className="relative border-t border-white/[0.06] px-3.5 py-2.5 md:hidden"
      >
        <div
          className={`flex items-center rounded-full border bg-white/[0.05] px-3.5 py-2 backdrop-blur-xl transition-all ${
            isSearchFocused
              ? "border-white/45 bg-white/[0.08]"
              : "border-white/12"
          }`}
        >
          <Search className="mr-2 h-4 w-4 shrink-0 text-white/45" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            placeholder="Search 100 bottles, Stanley, Kids, Gym..."
            aria-label="Search products"
            className="min-w-0 w-full bg-transparent text-base text-white placeholder-white/40 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="ml-2 rounded-full p-1 text-white/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {renderSearchDropdown()}
      </div>

      {/* Desktop Category Strip */}
      <nav
        aria-label="Category quick links"
        className="hidden border-t border-white/[0.06] bg-white/[0.015] md:block"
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
                      ? "bg-white font-semibold text-[#08080A]"
                      : "text-white/55 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-4 text-xs text-white/45">
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <Gift className="h-3.5 w-3.5 text-[#E62429]" />
              Complimentary Tea Cup w/ Every Bottle
            </span>
            <span className="text-white/15">|</span>
            <span>
              Concierge: <strong className="text-white">0000</strong>
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#08080A]/96 backdrop-blur-2xl md:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-3.5">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.category}
                  type="button"
                  onClick={() => handleCategoryClick(link.category)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium ${
                    activeCategory === link.category
                      ? "border-white bg-white font-semibold text-[#08080A]"
                      : "border-white/10 bg-white/[0.04] text-white/80"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleContactClick}
                className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs font-medium text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#E62429]" />
                Contact Showroom (0000 • XYZ)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
