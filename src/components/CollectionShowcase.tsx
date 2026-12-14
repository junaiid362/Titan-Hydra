"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Gift, ShieldCheck, Sparkles, Truck } from "lucide-react";
import type { BottleColorId, BottleShape } from "@/data/catalog";
import type { CategoryFilter } from "@/components/Navbar";
import BottlePreview from "@/components/BottlePreview";

interface CollectionShowcaseProps {
  onSelectCategory: (cat: CategoryFilter) => void;
}

const COLLECTIONS: Array<{
  num: string;
  title: string;
  subtitle: string;
  price: string;
  count: string;
  category: CategoryFilter;
  shape: BottleShape;
  color: BottleColorId;
}> = [
  {
    num: "01",
    title: "Stanley-Style",
    subtitle: "40oz heavy-duty quenchers with ergonomic handle & straw",
    price: "Rs. 500",
    count: "10 Models",
    category: "Stanley-Style",
    shape: "stanley",
    color: "black",
  },
  {
    num: "02",
    title: "Gym & Travel",
    subtitle: "Sculpted finger-grip insulated sports bottles with chug lid",
    price: "Rs. 400",
    count: "15 Models",
    category: "Gym & Travel",
    shape: "gym",
    color: "blue",
  },
  {
    num: "03",
    title: "Kids & School",
    subtitle: "Leak-proof push-button flip-top flasks for school & play",
    price: "Rs. 300",
    count: "25 Models",
    category: "Kids & School",
    shape: "kids",
    color: "yellow",
  },
  {
    num: "04",
    title: "Home & Everyday",
    subtitle: "Sleek minimalist brushed-steel flasks for fridge & desk",
    price: "Rs. 200",
    count: "50 Models",
    category: "Home & Everyday",
    shape: "home",
    color: "pink",
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Signature TITAN HYDRA",
    detail: "Crest & wordmark printed on every vessel",
  },
  {
    icon: Sparkles,
    title: "5 Matte Finishes",
    detail: "Black, Yellow, Green, Pink & Blue",
  },
  {
    icon: Gift,
    title: "Complimentary Tea Cup",
    detail: "Free Rs. 0 hero mug with every bottle",
  },
  {
    icon: Truck,
    title: "Cash on Delivery",
    detail: "Fast nationwide doorstep dispatch",
  },
];

export default function CollectionShowcase({
  onSelectCategory,
}: CollectionShowcaseProps) {
  const handleSelect = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-label="Shop by collection"
      className="relative border-b border-white/[0.08] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-white/60 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
              Curated Lineup
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shop by Collection
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-white/50 sm:text-right">
            Four distinct silhouettes engineered by Labour Bottles — each
            unlocking a complimentary TITAN HYDRA ceramic tea cup.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <motion.button
              key={col.num}
              type="button"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={() => handleSelect(col.category)}
              className="glass-surface group flex min-w-0 flex-col overflow-hidden rounded-2xl p-2 text-left transition-all duration-300 hover:border-white/30 sm:rounded-3xl sm:p-3"
            >
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#101012] sm:rounded-2xl">
                <span className="absolute top-2 left-2 z-20 rounded-full border border-white/15 bg-[#08080A]/75 px-2 py-0.5 text-[9px] font-semibold tracking-wider text-white/90 backdrop-blur-md sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-widest">
                  <span className="text-[#E62429]">{col.num}</span> • {col.count}
                </span>
                <span className="absolute top-2 right-2 z-20 hidden h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/70 text-white/75 backdrop-blur-md transition-colors group-hover:border-[#E62429] group-hover:bg-[#E62429] group-hover:text-white sm:top-3 sm:right-3 sm:flex sm:h-8 sm:w-8">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                  <BottlePreview
                    shape={col.shape}
                    color={col.color}
                    size="md"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between px-1 pt-2.5 pb-1 sm:px-2 sm:pt-4 sm:pb-2">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="font-display text-xs font-bold text-white transition-colors group-hover:text-[#E62429] sm:text-base">
                      {col.title}
                    </h3>
                    <span className="font-display text-xs font-bold text-white tabular-nums sm:text-sm">
                      {col.price}
                    </span>
                  </div>
                  <p className="mt-1 hidden text-xs leading-relaxed text-white/50 sm:block sm:mt-1.5">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Frosted Glass Brand Pillars Ribbon */}
        <div className="glass-surface mt-6 grid grid-cols-2 gap-3.5 rounded-2xl p-4 sm:mt-8 sm:gap-4 sm:rounded-3xl sm:p-5 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.08]">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex min-w-0 items-start gap-2.5 sm:items-center sm:gap-3.5 lg:px-4 first:lg:pl-1"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-[#E62429] sm:h-10 sm:w-10 sm:rounded-xl">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold leading-tight text-white sm:text-xs">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-snug text-white/48 sm:text-[11px]">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
