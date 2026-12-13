"use client";

import React from "react";
import { Gift, MapPin, Phone } from "lucide-react";
import type { CategoryFilter } from "@/components/Navbar";
import { TitanHydraCrest } from "@/components/BottlePreview";

interface FooterProps {
  onSelectCategory: (cat: CategoryFilter) => void;
}

export default function Footer({ onSelectCategory }: FooterProps) {
  const jumpToCategory = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#060608]/80 pt-14 pb-10 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05]">
                <svg viewBox="0 0 80 60" className="h-8 w-8" aria-hidden="true">
                  <TitanHydraCrest cx={40} cy={32} scale={1.04} />
                </svg>
              </div>
              <div>
                <p className="font-display flex items-center gap-1.5 text-sm font-bold tracking-[0.2em] text-white uppercase">
                  Labour Bottles
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E62429]" />
                </p>
                <p className="text-[9px] font-medium tracking-[0.26em] text-white/45 uppercase">
                  TITAN HYDRA Official Flagship
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              100 signature TITAN HYDRA water bottles in five tactile matte
              finishes — paired with a complimentary ceramic tea cup on every
              bottle order.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E62429]/45 bg-[#E62429]/15 px-3.5 py-1.5 text-xs font-medium text-white">
              <Gift className="h-3.5 w-3.5 text-[#E62429]" />
              Complimentary Tea Cup (Rs. 0) w/ Every Bottle
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-white/85 uppercase">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              {[
                { label: "Stanley-Style (Rs. 500)", cat: "Stanley-Style" as CategoryFilter },
                { label: "Home & Everyday (Rs. 200)", cat: "Home & Everyday" as CategoryFilter },
                { label: "Kids & School (Rs. 300)", cat: "Kids & School" as CategoryFilter },
                { label: "Gym & Travel (Rs. 400)", cat: "Gym & Travel" as CategoryFilter },
                { label: "Hero Tea Cups (FREE w/ Bottle)", cat: "Tea Cups" as CategoryFilter },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(link.cat)}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold tracking-[0.2em] text-white/85 uppercase">
              Showroom Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E62429]" />
                <span>
                  Phone: <strong className="text-white">0000</strong>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#E62429]" />
                <span>
                  Address: <strong className="text-white">XYZ</strong>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/[0.08] pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Labour Bottles — TITAN HYDRA Flagship.</p>
          <p>Phone: 0000 • Address: XYZ • Cash on Delivery</p>
        </div>
      </div>
    </footer>
  );
}
