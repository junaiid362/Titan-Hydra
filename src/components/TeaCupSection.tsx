"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Gift, ShoppingBag, Star } from "lucide-react";
import type { BottleColorId, Product } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import BottlePreview from "@/components/BottlePreview";

interface TeaCupSectionProps {
  teaCups: Product[];
  onQuickView: (product: Product, color: BottleColorId) => void;
}

export default function TeaCupSection({
  teaCups,
  onQuickView,
}: TeaCupSectionProps) {
  const {
    hasWaterBottle,
    freeTeaCup,
    selectFreeTeaCup,
    addToCart,
    setIsCartOpen,
  } = useCart();

  return (
    <section
      id="tea-cups"
      className="relative border-y border-[#F5F2EB]/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-surface-strong flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A853]/35 bg-[#D4A853]/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#D4A853] uppercase">
              <Gift className="h-3.5 w-3.5" />
              Complimentary Gift • 10 Ceramic Tea Cups
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-3xl">
              Buy Any Bottle. Select Any Tea Cup{" "}
              <span className="text-[#D4A853]">Complimentary.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#F5F2EB]/60">
              Every water bottle order automatically unlocks one of these 10
              ceramic TITAN HYDRA tea cups for{" "}
              <strong className="text-[#F5F2EB]">Rs. 0</strong> in your bag — or
              add individual mugs from Rs. 150–250.
            </p>
          </div>

          <div className="shrink-0">
            {hasWaterBottle ? (
              <div className="glass-gold rounded-2xl px-4 py-3 text-left sm:text-right">
                <p className="text-xs font-bold tracking-wider text-[#D4A853] uppercase">
                  Complimentary Gift Unlocked
                </p>
                <p className="mt-0.5 text-xs text-[#F5F2EB]/80">
                  {freeTeaCup
                    ? `Selected: ${freeTeaCup.name}`
                    : "Choose any cup below for Rs. 0"}
                </p>
              </div>
            ) : (
              <a
                href="#catalog"
                className="font-display inline-flex items-center gap-2 rounded-full bg-[#F5F2EB] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#D4A853]"
              >
                <Gift className="h-4 w-4" />
                Add a Bottle to Unlock
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {teaCups.map((cup) => {
            const isClaimed = hasWaterBottle && freeTeaCup?.id === cup.id;

            return (
              <motion.div
                key={cup.id}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`group flex flex-col overflow-hidden rounded-3xl p-3 transition-all ${
                  isClaimed
                    ? "glass-gold"
                    : "glass-surface hover:border-[#D4A853]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onQuickView(cup, cup.defaultColor)}
                  className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl border border-[#F5F2EB]/[0.06] bg-[#101012] focus:outline-none"
                >
                  <span
                    className={`pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-full px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md ${
                      isClaimed
                        ? "bg-[#D4A853] text-[#0B0B0C]"
                        : "border border-[#F5F2EB]/15 bg-[#0B0B0C]/65 text-[#F5F2EB]/85"
                    }`}
                  >
                    {isClaimed ? "Claimed" : "Rs. 0 w/ Bottle"}
                  </span>

                  <BottlePreview
                    shape="teacup"
                    color={cup.defaultColor}
                    size="md"
                  />
                </button>

                <div className="flex flex-1 flex-col px-1 pt-3 pb-1">
                  <div className="flex items-center justify-between text-[11px] text-[#F5F2EB]/45">
                    <span>{cup.capacity}</span>
                    <span className="inline-flex items-center gap-1 text-[#F5F2EB]/75">
                      <Star className="h-3 w-3 fill-[#D4A853] text-[#D4A853]" />
                      {cup.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-1 line-clamp-2 min-h-[2.3rem] text-xs font-semibold leading-snug text-[#F5F2EB]">
                    {cup.name}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="font-display text-sm font-bold text-[#F5F2EB] tabular-nums">
                      Rs. {cup.price}
                    </span>
                    <span className="text-[10px] font-medium text-[#D4A853]">
                      or FREE
                    </span>
                  </div>

                  {hasWaterBottle ? (
                    <div className="mt-3 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          selectFreeTeaCup(cup, cup.defaultColor);
                          setIsCartOpen(true);
                        }}
                        className={`flex flex-1 items-center justify-center gap-1 rounded-full py-2 text-[11px] font-semibold transition-colors ${
                          isClaimed
                            ? "bg-[#D4A853] text-[#0B0B0C]"
                            : "border border-[#D4A853]/60 bg-[#D4A853]/12 text-[#D4A853] hover:bg-[#D4A853] hover:text-[#0B0B0C]"
                        }`}
                      >
                        {isClaimed ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Claimed
                          </>
                        ) : (
                          <>
                            <Gift className="h-3.5 w-3.5" />
                            Claim Free
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(cup, cup.defaultColor, 1)}
                        title={`Buy extra for Rs. ${cup.price}`}
                        aria-label={`Buy extra ${cup.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.05] text-[#F5F2EB]/70 hover:border-[#D4A853] hover:text-[#D4A853]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addToCart(cup, cup.defaultColor, 1)}
                      className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.06] py-2 text-[11px] font-semibold text-[#F5F2EB] transition-colors hover:border-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#0B0B0C]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add — Rs. {cup.price}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
