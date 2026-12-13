"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartToast() {
  const { toast, dismissToast, setIsCartOpen } = useCart();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-5 bottom-5 z-50 flex max-w-sm flex-col items-end"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="glass-surface-strong pointer-events-auto flex items-start gap-3.5 rounded-2xl border border-[#D4A853]/40 p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4A853]/35 bg-[#D4A853]/14 text-[#D4A853]">
              {toast.accent === "green" ? (
                <Gift className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-display text-xs font-bold tracking-wider text-[#D4A853] uppercase">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#F5F2EB]/75">
                {toast.subtitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  setIsCartOpen(true);
                }}
                className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F5F2EB] transition-colors hover:text-[#D4A853]"
              >
                <ShoppingBag className="h-3 w-3" />
                Open Bag →
              </button>
            </div>

            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#F5F2EB]/45 transition-colors hover:bg-[#F5F2EB]/10 hover:text-[#F5F2EB]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
