"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Eye, ShoppingBag, Star } from "lucide-react";
import {
  BOTTLE_COLORS,
  COLOR_MAP,
  type BottleColorId,
  type Product,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import BottlePreview from "@/components/BottlePreview";

interface ProductCardProps {
  product: Product;
  globalColorOverride?: BottleColorId | null;
  onQuickView: (product: Product, color: BottleColorId) => void;
}

export default function ProductCard({
  product,
  globalColorOverride = null,
  onQuickView,
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<BottleColorId>(
    globalColorOverride ?? product.defaultColor
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (globalColorOverride) {
      setSelectedColor(globalColorOverride);
    }
  }, [globalColorOverride]);

  const colorMeta = COLOR_MAP[selectedColor];

  const handleAddToCart = () => {
    addToCart(product, selectedColor, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="glass-surface group relative flex min-w-0 flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-white/30 sm:rounded-3xl"
    >
      {/* Studio Image Frame */}
      <div className="relative m-2 overflow-hidden rounded-xl border border-white/[0.06] bg-[#101012] sm:m-2.5 sm:rounded-2xl">
        {product.badge && (
          <span className="pointer-events-none absolute top-2 left-2 z-20 max-w-[75%] truncate rounded-full border border-white/15 bg-[#08080A]/75 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-md sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-2 right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/75 text-white/75 backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-[#08080A] sm:top-3 sm:right-3 sm:h-8 sm:w-8"
        >
          <Eye className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          className="block aspect-[4/4.3] w-full overflow-hidden focus:outline-none"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="h-full w-full"
          >
            <BottlePreview
              shape={product.bottle_shape}
              color={selectedColor}
              size="md"
            />
          </motion.div>
        </button>
      </div>

      {/* Responsive Editorial Product Meta (crisp at both 2-col mobile & 4-col desktop) */}
      <div className="flex flex-1 flex-col px-2.5 pt-1 pb-3 sm:px-4 sm:pt-1.5 sm:pb-4">
        <div className="flex items-center justify-between gap-1 text-[10px] text-white/45 sm:text-[11px]">
          <span className="truncate">{product.category}</span>
          <span className="inline-flex shrink-0 items-center gap-0.5 text-white/75 sm:gap-1">
            <Star className="h-2.5 w-2.5 fill-[#E62429] text-[#E62429] sm:h-3 sm:w-3" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1 line-clamp-2 min-h-[2.2rem] text-xs font-semibold leading-snug text-white transition-colors group-hover:text-white/90 sm:mt-1.5 sm:min-h-[2.5rem] sm:text-sm">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedColor)}
            className="text-left focus:outline-none"
          >
            {product.name}
          </button>
        </h3>

        {/* 5 Live Product Finish Swatches (fits comfortably in 2-col mobile!) */}
        <div className="mt-2.5 flex items-center justify-between gap-1 sm:mt-3">
          <div
            className="flex items-center gap-1 sm:gap-1.5"
            role="radiogroup"
            aria-label={`Select color for ${product.name}`}
          >
            {BOTTLE_COLORS.map((c) => {
              const active = selectedColor === c.id;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedColor(c.id)}
                  aria-label={`${c.name} color`}
                  aria-checked={active}
                  role="radio"
                  title={c.name}
                  className={`h-4 w-4 rounded-full border-2 transition-all sm:h-5 sm:w-5 ${
                    active
                      ? "scale-110 border-white ring-2 ring-[#E62429]"
                      : "border-white/25 hover:border-white/75"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
          <span className="hidden text-[11px] font-medium text-white/48 sm:inline">
            {colorMeta.name}
          </span>
        </div>

        {/* Price + Crisp Add Button */}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 sm:mt-4 sm:gap-3 sm:pt-3.5">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white tabular-nums sm:text-lg">
              Rs. {product.price}
            </p>
            <p className="truncate text-[9px] font-medium text-white/55 sm:text-[10px]">
              {product.is_tea_cup ? (
                <span className="text-[#E62429]">Free w/ bottle</span>
              ) : (
                <>
                  + <span className="text-[#E62429]">Free</span> cup
                </>
              )}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs ${
              justAdded
                ? "bg-[#E62429] text-white"
                : "border border-white/18 bg-white/[0.08] text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#08080A]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3 w-3 stroke-[2.5] sm:h-3.5 sm:w-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Add</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
