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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08080A]/80 p-4 backdrop-blur-xl"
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
            className="glass-surface-strong relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#0E0E11]/94 sm:rounded-[2rem]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/75 text-white/75 backdrop-blur-md transition-colors hover:border-white hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative flex flex-col items-center justify-center bg-[#101012] p-4 sm:p-6 md:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                  <BottlePreview
                    shape={product.bottle_shape}
                    color={selectedColor}
                    size="lg"
                  />
                </div>

                <div className="glass-surface mt-3 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-white/75">
                  <span
                    className="h-3 w-3 rounded-full border border-white/40"
                    style={{ backgroundColor: colorMeta.hex }}
                  />
                  <span>{colorMeta.name}</span>
                  <span className="text-white/25">•</span>
                  <span className="text-white">{product.capacity}</span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 sm:p-7 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-white/45">
                    <span className="font-semibold tracking-wider text-[#E62429] uppercase">
                      {product.category}
                    </span>
                    <span>•</span>
                    <span>{product.sku}</span>
                  </div>

                  <h2
                    id="quick-view-title"
                    className="font-display mt-2 pr-8 text-2xl font-bold tracking-tight text-white"
                  >
                    {product.name}
                  </h2>

                  <div className="mt-2.5 flex items-center gap-2 text-xs text-white/55">
                    <span className="inline-flex items-center gap-1 font-semibold text-white">
                      <Star className="h-3.5 w-3.5 fill-[#E62429] text-[#E62429]" />
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviews_count} reviews)</span>
                    <span>•</span>
                    <span>{product.soldCount.toLocaleString()}+ sold</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-3">
                    <span className="font-display text-3xl font-bold text-white tabular-nums">
                      Rs. {product.price}
                    </span>
                    <span className="rounded-full border border-[#E62429]/45 bg-[#E62429]/15 px-3 py-1 text-xs font-medium text-white">
                      {product.is_tea_cup
                        ? "Complimentary (Rs. 0) w/ any bottle"
                        : "+ Complimentary Tea Cup"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/62">
                    {product.description}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-white/50">
                      Finish:{" "}
                      <span className="font-semibold text-white">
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
                                ? "border-white bg-white text-[#08080A] font-semibold"
                                : "border-white/12 bg-white/[0.04] text-white/65 hover:border-white/35 hover:text-white"
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-white/30"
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
                        className="flex items-center gap-2 text-xs text-white/65"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E62429]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04]">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-white/60 hover:text-white"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-white tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="p-2.5 text-white/60 hover:text-white"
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
                      className="font-display flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#08080A] uppercase transition-colors hover:bg-[#E62429] hover:text-white"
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
                      className="glass-accent font-display flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#E62429]"
                    >
                      <Gift className="h-4 w-4" />
                      Claim as Complimentary Tea Cup (Rs. 0)
                    </button>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[11px] text-white/45">
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-3.5 w-3.5 text-[#E62429]" />
                      Cash on Delivery
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#E62429]" />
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
