"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Gift,
  ShoppingBag,
} from "lucide-react";
import {
  BOTTLE_COLORS,
  COLOR_MAP,
  type BottleColorId,
  type BottleShape,
  type Product,
} from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import BottlePreview from "@/components/BottlePreview";
import type { CategoryFilter } from "@/components/Navbar";

interface HeroProps {
  flagshipProducts: Record<Exclude<BottleShape, "teacup">, Product>;
  onShopCategory: (category: CategoryFilter) => void;
}

const HERO_SHAPES: Array<{
  shape: Exclude<BottleShape, "teacup">;
  label: string;
}> = [
  { shape: "stanley", label: "Stanley-Style" },
  { shape: "gym", label: "Gym" },
  { shape: "kids", label: "Kids" },
  { shape: "home", label: "Home" },
];

export default function Hero({ flagshipProducts, onShopCategory }: HeroProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const [selectedColor, setSelectedColor] = useState<BottleColorId>("black");
  const [selectedShape, setSelectedShape] =
    useState<Exclude<BottleShape, "teacup">>("stanley");

  const activeProduct = flagshipProducts[selectedShape];
  const colorMeta = COLOR_MAP[selectedColor];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 190,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 190,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToCatalog = (category: CategoryFilter) => {
    onShopCategory(category);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#F5F2EB]/[0.08] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* LEFT COLUMN — Real Flagship Brand Editorial Copy */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="lg:col-span-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#D4A853]" />
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#D4A853] uppercase">
              Labour Bottles • Flagship Store
            </span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.75rem]"
          >
            Built to Outlast.
            <span className="mt-1.5 block text-[#D4A853]">TITAN HYDRA</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#F5F2EB]/62 sm:text-lg"
          >
            Precision-crafted drinkware engineered for everyday ritual. Explore
            100 signature bottles in five tactile matte finishes — from{" "}
            <span className="text-[#F5F2EB]">Rs. 200</span> home flasks to{" "}
            <span className="text-[#F5F2EB]">Rs. 500</span> Stanley-Style
            quenchers.
          </motion.p>

          {/* Editorial Complimentary Gift Callout (Frosted Gold Glass) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0 },
            }}
            className="glass-gold mt-7 flex items-center gap-3.5 rounded-2xl px-4 py-3.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A853]/40 bg-[#D4A853]/15 text-[#D4A853]">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#F5F2EB]">
                Complimentary Hero Tea Cup Included (Rs. 0)
              </p>
              <p className="mt-0.5 text-xs text-[#F5F2EB]/60">
                Order any water bottle and select your free ceramic tea cup
                inside your bag.
              </p>
            </div>
          </motion.div>

          {/* Primary & Secondary Flagship CTAs */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToCatalog("All")}
              className="font-display inline-flex items-center gap-2.5 rounded-full bg-[#F5F2EB] px-8 py-4 text-xs font-bold tracking-[0.16em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#D4A853]"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToCatalog("Stanley-Style")}
              className="glass-surface font-display inline-flex items-center gap-2 rounded-full px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#F5F2EB] uppercase transition-colors hover:border-[#D4A853]/65 hover:text-[#D4A853]"
            >
              Top 10 Stanley-Style
            </motion.button>
          </motion.div>

          {/* Clean Flagship Metrics Row */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-[#F5F2EB]/[0.09] pt-6"
          >
            <div>
              <p className="font-display text-2xl font-bold text-[#F5F2EB] tabular-nums">
                100
              </p>
              <p className="mt-0.5 text-[11px] tracking-wider text-[#F5F2EB]/45 uppercase">
                Signature Bottles
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#D4A853] tabular-nums">
                5
              </p>
              <p className="mt-0.5 text-[11px] tracking-wider text-[#F5F2EB]/45 uppercase">
                Matte Finishes
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#F5F2EB] tabular-nums">
                Rs. 0
              </p>
              <p className="mt-0.5 text-[11px] tracking-wider text-[#F5F2EB]/45 uppercase">
                Free Tea Cup
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — Translucent Showroom Display Vitrine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1100 }}
            className="glass-surface-strong relative overflow-hidden rounded-[2rem] p-5 sm:p-7"
          >
            {/* Subtle top champagne gold glass hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-14 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4A853]/70 to-transparent"
            />

            {/* Silhouette Selector + Price */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-full border border-[#F5F2EB]/12 bg-[#0B0B0C]/65 p-1 backdrop-blur-md">
                {HERO_SHAPES.map((item) => {
                  const active = selectedShape === item.shape;
                  return (
                    <button
                      key={item.shape}
                      type="button"
                      onClick={() => setSelectedShape(item.shape)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "bg-[#F5F2EB] font-semibold text-[#0B0B0C]"
                          : "text-[#F5F2EB]/55 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-display rounded-full border border-[#D4A853]/35 bg-[#D4A853]/12 px-3.5 py-1.5 text-xs font-bold text-[#D4A853] tabular-nums">
                Rs. {activeProduct.price}
              </span>
            </div>

            {/* 3D Tilting Studio Showcase */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative my-5 flex items-center justify-center overflow-hidden rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#101012]"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center justify-center"
              >
                <BottlePreview
                  shape={selectedShape}
                  color={selectedColor}
                  size="hero"
                  priority
                />
              </motion.div>

              <div className="glass-surface pointer-events-none absolute bottom-3.5 left-3.5 z-20 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-[#F5F2EB]/85">
                {activeProduct.capacity} • {colorMeta.name} Finish
              </div>
            </motion.div>

            {/* Bottom Translucent Configurator Bar */}
            <div className="rounded-2xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.035] p-4 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#F5F2EB]">
                    {activeProduct.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F5F2EB]/48">
                    Select Finish:{" "}
                    <span className="font-medium text-[#D4A853]">
                      {colorMeta.name}
                    </span>
                  </p>
                </div>

                {/* Live 5 Product Color Swatches */}
                <div
                  className="flex items-center gap-2"
                  role="radiogroup"
                  aria-label="Choose flagship bottle color"
                >
                  {BOTTLE_COLORS.map((c) => {
                    const isSelected = selectedColor === c.id;
                    return (
                      <motion.button
                        key={c.id}
                        type="button"
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => setSelectedColor(c.id)}
                        aria-label={`Preview ${c.name} color`}
                        aria-checked={isSelected}
                        role="radio"
                        title={c.name}
                        className={`h-6 w-6 rounded-full border-2 transition-all ${
                          isSelected
                            ? "border-[#D4A853] ring-2 ring-[#D4A853]/45"
                            : "border-[#F5F2EB]/25 hover:border-[#F5F2EB]/70"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  addToCart(activeProduct, selectedColor, 1);
                  setIsCartOpen(true);
                }}
                className="font-display mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A853] py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#E2BA68]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add {colorMeta.name} to Bag — Rs. {activeProduct.price}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
