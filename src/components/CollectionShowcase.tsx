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
      className="relative border-b border-[#F5F2EB]/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4A853] uppercase">
              Curated Lineup
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F5F2EB] sm:text-3xl">
              Shop by Collection
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#F5F2EB]/50 sm:text-right">
            Four distinct silhouettes engineered by Labour Bottles — each
            unlocking a complimentary TITAN HYDRA ceramic tea cup.
          </p>
        </div>

        {/* 4 Frosted Glass Showroom Collection Tiles */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <motion.button
              key={col.num}
              type="button"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={() => handleSelect(col.category)}
              className="glass-surface group flex flex-col overflow-hidden rounded-3xl p-3 text-left transition-all duration-300 hover:border-[#D4A853]/55"
            >
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-[#F5F2EB]/[0.07] bg-[#101012]">
                <span className="absolute top-3 left-3 z-20 rounded-full border border-[#F5F2EB]/15 bg-[#0B0B0C]/65 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-[#D4A853] backdrop-blur-md">
                  {col.num} • {col.count}
                </span>
                <span className="absolute top-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F2EB]/15 bg-[#0B0B0C]/65 text-[#F5F2EB]/75 backdrop-blur-md transition-colors group-hover:border-[#D4A853] group-hover:text-[#D4A853]">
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

              <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#F5F2EB] transition-colors group-hover:text-[#D4A853]">
                      {col.title}
                    </h3>
                    <span className="font-display text-sm font-bold text-[#D4A853] tabular-nums">
                      {col.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F2EB]/50">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Frosted Glass Showroom Pillars Ribbon */}
        <div className="glass-surface mt-8 grid grid-cols-1 gap-4 rounded-3xl p-5 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#F5F2EB]/[0.08]">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-center gap-3.5 lg:px-4 first:lg:pl-1"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A853]/30 bg-[#D4A853]/10 text-[#D4A853]">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F5F2EB]">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#F5F2EB]/48">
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
