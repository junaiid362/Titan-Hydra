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
      className="pointer-events-none fixed inset-x-3 bottom-3 z-50 flex flex-col items-end sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="glass-surface-strong pointer-events-auto flex items-start gap-3.5 rounded-2xl border border-white/20 p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E62429] text-white">
              {toast.accent === "green" ? (
                <Gift className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-display text-xs font-bold tracking-wider text-white uppercase">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                {toast.subtitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  setIsCartOpen(true);
                }}
                className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E62429] transition-colors hover:text-white"
              >
                <ShoppingBag className="h-3 w-3" />
                Open Bag →
              </button>
            </div>

            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
