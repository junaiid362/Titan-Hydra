"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  COLOR_MAP,
  type BottleColorId,
  type BottleShape,
} from "@/data/catalog";

interface BottlePreviewProps {
  shape: BottleShape;
  color: BottleColorId;
  className?: string;
  size?: "sm" | "md" | "lg" | "hero";
  interactiveShine?: boolean;
  showAura?: boolean;
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BottlePreviewProps["size"]>, string> = {
  sm: "w-14 h-16",
  md: "w-full h-full",
  lg: "w-64 h-80 sm:w-72 sm:h-[360px]",
  hero: "w-72 h-[370px] sm:w-80 sm:h-[420px] lg:w-[370px] lg:h-[465px]",
};

export function getBottleImageSrc(
  shape: BottleShape,
  color: BottleColorId
): string {
  return `/products/${shape}-${color}.jpg`;
}

/**
 * Refined Brushed-Gold & Ivory brand monogram crest for header/footer identity.
 */
export function TitanHydraCrest({
  crestFill = "#D4A853",
  crestStroke = "#F5F2EB",
  cx = 40,
  cy = 32,
  scale = 1,
}: {
  crestFill?: string;
  crestStroke?: string;
  textFill?: string;
  cx?: number;
  cy?: number;
  scale?: number;
  compact?: boolean;
}) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path
        d="M 0 -22 L 18 -12 L 14 7 L 0 20 L -14 7 L -18 -12 Z"
        fill="none"
        stroke={crestFill}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M 0 -16 L 12.5 -9 L 9.5 4.5 L 0 13.5 L -9.5 4.5 L -12.5 -9 Z"
        fill={crestFill}
        fillOpacity="0.14"
        stroke={crestStroke}
        strokeWidth="1.2"
        strokeOpacity="0.65"
        strokeLinejoin="round"
      />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill="#F5F2EB"
        fontFamily="var(--font-display), sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        TH
      </text>
    </g>
  );
}

export default function BottlePreview({
  shape,
  color,
  className = "",
  size = "md",
  priority = false,
}: BottlePreviewProps) {
  const palette = COLOR_MAP[color];
  const src = getBottleImageSrc(shape, color);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#101012] select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.img
          key={`${shape}-${color}`}
          src={src}
          alt={`TITAN HYDRA ${shape} in ${palette.name}`}
          loading={priority || size === "hero" ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="h-full w-full object-cover"
        />
      </AnimatePresence>
    </div>
  );
}
