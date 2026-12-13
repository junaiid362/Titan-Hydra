"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import {
  BOTTLE_COLORS,
  COLOR_MAP,
  type BottleColorId,
  type Product,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import BottlePreview from "@/components/BottlePreview";

interface QuickViewModalProps {
  product: Product | null;
  initialColor: BottleColorId;
  onClose: () => void;
}

export default function QuickViewModal({
  product,
  initialColor,
  onClose,
}: QuickViewModalProps) {
  const {
    addToCart,
    hasWaterBottle,
    selectFreeTeaCup,
    setIsCartOpen,
  } = useCart();

  const [selectedColor, setSelectedColor] =
    useState<BottleColorId>(initialColor);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor);
      setQuantity(1);
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  const colorMeta = COLOR_MAP[selectedColor];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/80 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-strong relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-[#101012]/90"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#0B0B0C]/70 text-[#F5F2EB]/75 backdrop-blur-md transition-colors hover:border-[#D4A853] hover:text-[#F5F2EB]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative flex flex-col items-center justify-center bg-[#101012] p-6 md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#F5F2EB]/[0.08]">
                  <BottlePreview
                    shape={product.bottle_shape}
                    color={selectedColor}
                    size="lg"
                  />
                </div>

                <div className="glass-surface mt-3 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-[#F5F2EB]/75">
                  <span
                    className="h-3 w-3 rounded-full border border-[#F5F2EB]/40"
                    style={{ backgroundColor: colorMeta.hex }}
                  />
                  <span>{colorMeta.name}</span>
                  <span className="text-[#F5F2EB]/25">•</span>
                  <span className="text-[#D4A853]">{product.capacity}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#F5F2EB]/45">
                    <span className="font-semibold tracking-wider text-[#D4A853] uppercase">
                      {product.category}
                    </span>
                    <span>•</span>
                    <span>{product.sku}</span>
                  </div>

                  <h2
                    id="quick-view-title"
                    className="font-display mt-2 pr-8 text-2xl font-bold tracking-tight text-[#F5F2EB]"
                  >
                    {product.name}
                  </h2>

                  <div className="mt-2.5 flex items-center gap-2 text-xs text-[#F5F2EB]/55">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F5F2EB]">
                      <Star className="h-3.5 w-3.5 fill-[#D4A853] text-[#D4A853]" />
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviews_count} reviews)</span>
                    <span>•</span>
                    <span>{product.soldCount.toLocaleString()}+ sold</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-3xl font-bold text-[#F5F2EB] tabular-nums">
                      Rs. {product.price}
                    </span>
                    <span className="rounded-full border border-[#D4A853]/35 bg-[#D4A853]/12 px-3 py-1 text-xs font-medium text-[#D4A853]">
                      {product.is_tea_cup
                        ? "Complimentary (Rs. 0) w/ any bottle"
                        : "+ Complimentary Tea Cup"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/62">
                    {product.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#F5F2EB]/50">
                      Finish:{" "}
                      <span className="font-semibold text-[#F5F2EB]">
                        {colorMeta.name}
                      </span>
                    </p>
                    <div
                      className="mt-2.5 flex flex-wrap items-center gap-2"
                      role="radiogroup"
                      aria-label="Choose bottle color"
                    >
                      {BOTTLE_COLORS.map((c) => {
                        const active = selectedColor === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setSelectedColor(c.id)}
                            role="radio"
                            aria-checked={active}
                            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                              active
                                ? "border-[#D4A853] bg-[#D4A853]/14 text-[#F5F2EB]"
                                : "border-[#F5F2EB]/12 bg-[#F5F2EB]/[0.04] text-[#F5F2EB]/60 hover:border-[#F5F2EB]/30 hover:text-[#F5F2EB]"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-[#F5F2EB]/30"
                              style={{ backgroundColor: c.hex }}
                            />
                            {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs text-[#F5F2EB]/65"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4A853]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#F5F2EB]/[0.08] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.04]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[#F5F2EB] tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="p-2.5 text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        addToCart(product, selectedColor, quantity);
                        onClose();
                        setIsCartOpen(true);
                      }}
                      className="font-display flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4A853] px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#E2BA68]"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add to Bag — Rs. {product.price * quantity}
                    </motion.button>
                  </div>

                  {product.is_tea_cup && hasWaterBottle && (
                    <button
                      type="button"
                      onClick={() => {
                        selectFreeTeaCup(product, selectedColor);
                        onClose();
                        setIsCartOpen(true);
                      }}
                      className="glass-gold font-display flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold tracking-wider text-[#D4A853] uppercase hover:bg-[#D4A853] hover:text-[#0B0B0C]"
                    >
                      <Gift className="h-4 w-4" />
                      Claim as Complimentary Tea Cup (Rs. 0)
                    </button>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[11px] text-[#F5F2EB]/45">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-3.5 w-3.5 text-[#D4A853]" />
                      Cash on Delivery
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#D4A853]" />
                      Official TITAN HYDRA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
