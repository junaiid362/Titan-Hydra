"use client";

import React, { useMemo, useState } from "react";
import type { BottleColorId, BottleShape, Product } from "@/data/catalog";
import PromoBanner from "@/components/PromoBanner";
import Navbar, { type CategoryFilter } from "@/components/Navbar";
import Hero from "@/components/Hero";
import CollectionShowcase from "@/components/CollectionShowcase";
import ProductGrid from "@/components/ProductGrid";
import TeaCupSection from "@/components/TeaCupSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import QuickViewModal from "@/components/QuickViewModal";
import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";

interface StorefrontProps {
  products: Product[];
  dataSource: "supabase" | "local";
}

export default function Storefront({ products, dataSource }: StorefrontProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    color: BottleColorId;
  }>({
    product: null,
    color: "black",
  });

  const teaCups = useMemo(
    () => products.filter((p) => p.is_tea_cup),
    [products]
  );

  const flagshipProducts = useMemo<
    Record<Exclude<BottleShape, "teacup">, Product>
  >(() => {
    const findFirst = (shape: Exclude<BottleShape, "teacup">) =>
      products.find((p) => p.bottle_shape === shape) ?? products[0];
    return {
      stanley: findFirst("stanley"),
      gym: findFirst("gym"),
      kids: findFirst("kids"),
      home: findFirst("home"),
    };
  }, [products]);

  const handleOpenQuickView = (product: Product, color?: BottleColorId) => {
    setQuickViewState({
      product,
      color: color ?? product.defaultColor,
    });
  };

  const handleCloseQuickView = () => {
    setQuickViewState((prev) => ({ ...prev, product: null }));
  };

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip">
      <PromoBanner />

      <Navbar
        products={products}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onQuickView={(p) => handleOpenQuickView(p, p.defaultColor)}
      />

      <main className="flex-1">
        <Hero
          flagshipProducts={flagshipProducts}
          onShopCategory={setActiveCategory}
        />

        <CollectionShowcase onSelectCategory={setActiveCategory} />

        <ProductGrid
          products={products}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickView={handleOpenQuickView}
          dataSource={dataSource}
        />

        <TeaCupSection
          teaCups={teaCups}
          onQuickView={handleOpenQuickView}
        />

        <ContactSection />
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      <QuickViewModal
        product={quickViewState.product}
        initialColor={quickViewState.color}
        onClose={handleCloseQuickView}
      />

      <CartDrawer teaCups={teaCups} />
      <CartToast />
    </div>
  );
}
