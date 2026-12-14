"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Gift, ShoppingBag } from "lucide-react";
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
  shortLabel: string;
}> = [
  { shape: "stanley", label: "Stanley-Style", shortLabel: "Stanley" },
  { shape: "gym", label: "Gym", shortLabel: "Gym" },
  { shape: "kids", label: "Kids", shortLabel: "Kids" },
  { shape: "home", label: "Home", shortLabel: "Home" },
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
      className="relative overflow-hidden border-b border-white/[0.08] pt-7 pb-12 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* LEFT COLUMN */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="min-w-0 lg:col-span-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3"
          >
            <span className="h-[2px] w-6 bg-[#E62429] sm:w-7" />
            <span className="text-[10px] font-semibold tracking-[0.22em] text-white/75 uppercase sm:text-[11px] sm:tracking-[0.26em]">
              Labour Bottles • Flagship Store
            </span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            className="font-display text-[2.2rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.85rem]"
          >
            Built to Outlast.
            <span className="mt-1 block text-white/95 sm:mt-1.5">
              TITAN <span className="text-[#E62429]">HYDRA</span>
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-white/60 sm:mt-6 sm:text-lg"
          >
            Precision-crafted drinkware engineered for everyday performance.
            Explore 100 signature bottles in five tactile matte finishes — from{" "}
            <span className="font-medium text-white">Rs. 200</span> home flasks
            to <span className="font-medium text-white">Rs. 500</span>{" "}
            Stanley-Style quenchers.
          </motion.p>

          {/* Complimentary Tea Cup Callout */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0 },
            }}
            className="glass-accent mt-5 flex items-center gap-3 rounded-2xl px-3.5 py-3 sm:mt-7 sm:gap-3.5 sm:px-4 sm:py-3.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E62429] text-white sm:h-10 sm:w-10">
              <Gift className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wide text-white">
                Complimentary Hero Tea Cup (Rs. 0)
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-white/65 sm:text-xs">
                Order any water bottle and claim 1 of 10 ceramic tea cups free
                inside your bag.
              </p>
            </div>
          </motion.div>

          {/* Primary & Secondary CTAs (clean side-by-side / full-width on tiny phones) */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToCatalog("All")}
              className="font-display inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#08080A] uppercase transition-colors hover:bg-[#E62429] hover:text-white sm:w-auto sm:px-8 sm:py-4"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToCatalog("Stanley-Style")}
              className="glass-surface font-display inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-white/40 hover:bg-white/[0.1] sm:w-auto sm:px-7 sm:py-4"
            >
              Top 10 Stanley-Style
            </motion.button>
          </motion.div>

          {/* Metrics Row */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            className="mt-7 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.09] pt-5 sm:mt-10 sm:gap-6 sm:pt-6"
          >
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                100
              </p>
              <p className="mt-0.5 text-[10px] tracking-wider text-white/45 uppercase sm:text-[11px]">
                Bottles
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#E62429] tabular-nums sm:text-2xl">
                5
              </p>
              <p className="mt-0.5 text-[10px] tracking-wider text-white/45 uppercase sm:text-[11px]">
                Finishes
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                Rs. 0
              </p>
              <p className="mt-0.5 text-[10px] tracking-wider text-white/45 uppercase sm:text-[11px]">
                Free Cup
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN — Mobile-Safe Frosted Showroom Display Vitrine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="min-w-0 lg:col-span-6"
        >
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1100 }}
            className="glass-surface-strong relative overflow-hidden rounded-3xl p-4 sm:rounded-[2rem] sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            {/* Responsive 4-Button Silhouette Switcher (NEVER overflows 320px phones!) */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid w-full grid-cols-4 gap-1 rounded-full border border-white/12 bg-[#08080A]/70 p-1 backdrop-blur-md sm:inline-flex sm:w-auto">
                {HERO_SHAPES.map((item) => {
                  const active = selectedShape === item.shape;
                  return (
                    <button
                      key={item.shape}
                      type="button"
                      onClick={() => setSelectedShape(item.shape)}
                      className={`truncate rounded-full px-2 py-1.5 text-center text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs ${
                        active
                          ? "bg-white font-semibold text-[#08080A]"
                          : "text-white/55 hover:text-white"
                      }`}
                    >
                      <span className="sm:hidden">{item.shortLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="font-display self-end rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-bold text-white tabular-nums sm:self-auto sm:px-3.5 sm:py-1.5">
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
              className="relative my-4 flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012] sm:my-5"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex w-full items-center justify-center"
              >
                <BottlePreview
                  shape={selectedShape}
                  color={selectedColor}
                  size="hero"
                  priority
                />
              </motion.div>

              <div className="glass-surface pointer-events-none absolute bottom-3 left-3 z-20 rounded-full px-3 py-1 text-[10px] font-medium text-white/85 sm:bottom-3.5 sm:left-3.5 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                {activeProduct.capacity} • {colorMeta.name}
              </div>
            </motion.div>

            {/* Bottom Frosted Configurator Bar */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-xl sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {activeProduct.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/50">
                    Finish:{" "}
                    <span className="font-medium text-white">
                      {colorMeta.name}
                    </span>
                  </p>
                </div>

                {/* Live 5 Product Color Swatches */}
                <div
                  className="flex items-center gap-2.5"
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
                        className={`h-7 w-7 rounded-full border-2 transition-all sm:h-6 sm:w-6 ${
                          isSelected
                            ? "border-white ring-2 ring-[#E62429]"
                            : "border-white/25 hover:border-white/75"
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
                className="font-display mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-bold tracking-[0.12em] text-[#08080A] uppercase transition-colors hover:bg-[#E62429] hover:text-white sm:mt-4 sm:py-3.5"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span>
                  Add {colorMeta.name} — Rs. {activeProduct.price}
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
