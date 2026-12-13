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
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="glass-surface group relative flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-white/30"
    >
      {/* Studio Image Frame */}
      <div className="relative m-2.5 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#101012]">
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-white/15 bg-[#08080A]/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-md">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => onQuickView(product, selectedColor)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/70 text-white/75 backdrop-blur-md transition-all hover:border-white hover:bg-white hover:text-[#08080A]"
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

      {/* Editorial Product Meta */}
      <div className="flex flex-1 flex-col px-4 pt-1.5 pb-4">
        <div className="flex items-center justify-between text-[11px] text-white/45">
          <span>{product.category}</span>
          <span className="inline-flex items-center gap-1 text-white/75">
            <Star className="h-3 w-3 fill-[#E62429] text-[#E62429]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-white transition-colors group-hover:text-white/90">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedColor)}
            className="text-left focus:outline-none"
          >
            {product.name}
          </button>
        </h3>

        {/* 5 Live Product Finish Swatches */}
        <div className="mt-3 flex items-center justify-between">
          <div
            className="flex items-center gap-1.5"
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
                  className={`h-5 w-5 rounded-full border-2 transition-all ${
                    active
                      ? "scale-110 border-white ring-2 ring-[#E62429]"
                      : "border-white/25 hover:border-white/75"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
          <span className="text-[11px] font-medium text-white/48">
            {colorMeta.name}
          </span>
        </div>

        {/* Price + Crisp Monochrome/Crimson Button */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
          <div>
            <p className="font-display text-lg font-bold text-white tabular-nums">
              Rs. {product.price}
            </p>
            <p className="text-[10px] font-medium text-white/55">
              {product.is_tea_cup ? (
                <span className="text-[#E62429]">Free w/ bottle</span>
              ) : (
                <>
                  + <span className="text-[#E62429]">Free</span> tea cup
                </>
              )}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              justAdded
                ? "bg-[#E62429] text-white"
                : "border border-white/18 bg-white/[0.08] text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#08080A]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
