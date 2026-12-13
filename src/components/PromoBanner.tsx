"use client";

import React from "react";
import { Gift, ShieldCheck, Truck } from "lucide-react";

const ANNOUNCEMENTS = [
  {
    icon: Gift,
    text: "FLASH OFFER: Buy Any Water Bottle & Receive a Complimentary TITAN HYDRA Tea Cup (Rs. 0)",
    highlight: true,
  },
  {
    icon: ShieldCheck,
    text: "TITAN HYDRA OFFICIAL FLAGSHIP — 100 BOTTLES IN 5 MATTE FINISHES",
    highlight: false,
  },
  {
    icon: Truck,
    text: "COMPLIMENTARY CASH ON DELIVERY NATIONWIDE • DIRECT LINE: 0000",
    highlight: false,
  },
];

export default function PromoBanner() {
  return (
    <div
      className="relative z-50 overflow-hidden border-b border-[#F5F2EB]/[0.09] bg-[#0B0B0C]/85 py-2 text-[11px] font-medium tracking-[0.16em] uppercase backdrop-blur-xl"
      role="region"
      aria-label="Flash offer announcement"
    >
      <div className="promo-marquee flex w-max items-center gap-14 whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-14 pr-14">
            {ANNOUNCEMENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2.5"
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      item.highlight ? "text-[#D4A853]" : "text-[#F5F2EB]/45"
                    }`}
                  />
                  <span
                    className={
                      item.highlight
                        ? "font-semibold text-[#D4A853]"
                        : "text-[#F5F2EB]/70"
                    }
                  >
                    {item.text}
                  </span>
                  <span className="ml-6 text-[#F5F2EB]/20">•</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
