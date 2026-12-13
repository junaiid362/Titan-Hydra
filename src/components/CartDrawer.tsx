"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Banknote,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gift,
  Loader2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { COLOR_MAP, type BottleColorId, type Product } from "@/data/catalog";
import { useCart, type CartItem } from "@/context/CartContext";
import BottlePreview from "@/components/BottlePreview";

interface CartDrawerProps {
  teaCups: Product[];
}

interface OrderReceipt {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  totalAmount: number;
  itemCount: number;
  items: Array<{
    name: string;
    color: BottleColorId;
    quantity: number;
    price: number;
  }>;
  freeTeaCup: {
    name: string;
    color: BottleColorId;
    originalPrice: number;
  } | null;
  persisted: "supabase" | "local";
  createdAt: string;
}

type DrawerView = "cart" | "checkout" | "receipt";

export default function CartDrawer({ teaCups }: CartDrawerProps) {
  const {
    items,
    freeTeaCup,
    freeTeaCupColor,
    hasWaterBottle,
    subtotal,
    totalAmount,
    freeGiftSavings,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    selectFreeTeaCup,
    clearFreeTeaCup,
    clearCart,
  } = useCart();

  const [view, setView] = useState<DrawerView>("cart");
  const [showAllCups, setShowAllCups] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleClose = () => {
    setIsCartOpen(false);
    window.setTimeout(() => {
      if (view === "receipt") {
        setView("cart");
        setReceipt(null);
      }
      setErrorMsg(null);
    }, 260);
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg("Please fill in your name, phone number, and shipping address.");
      return;
    }

    if (items.length === 0) {
      setErrorMsg("Your bag is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const snapshotItems: CartItem[] = [...items];
      const snapshotFreeCup = hasWaterBottle ? freeTeaCup : null;
      const snapshotFreeCupColor = freeTeaCupColor;
      const snapshotTotal = totalAmount;

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          phone: phone.trim(),
          address: address.trim(),
          payment_method: "Cash on Delivery",
          items: snapshotItems.map((i) => ({
            product_id: i.product.id,
            name: i.product.name,
            category: i.product.category,
            color: i.color,
            price: i.product.price,
            quantity: i.quantity,
          })),
          free_teacup: snapshotFreeCup
            ? {
                product_id: snapshotFreeCup.id,
                name: snapshotFreeCup.name,
                color: snapshotFreeCupColor,
                original_price: snapshotFreeCup.price,
                price: 0,
              }
            : null,
          total_amount: snapshotTotal,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not place your order.");
      }

      setReceipt({
        orderId: data.orderId,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        paymentMethod: "Cash on Delivery (COD)",
        totalAmount: data.totalAmount ?? snapshotTotal,
        itemCount:
          snapshotItems.reduce((sum, i) => sum + i.quantity, 0) +
          (snapshotFreeCup ? 1 : 0),
        items: snapshotItems.map((i) => ({
          name: i.product.name,
          color: i.color,
          quantity: i.quantity,
          price: i.product.price,
        })),
        freeTeaCup: snapshotFreeCup
          ? {
              name: snapshotFreeCup.name,
              color: snapshotFreeCupColor,
              originalPrice: snapshotFreeCup.price,
            }
          : null,
        persisted: data.persisted ?? "local",
        createdAt: data.createdAt ?? new Date().toISOString(),
      });

      clearCart();
      setCustomerName("");
      setPhone("");
      setAddress("");
      setView("receipt");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unexpected error placing order."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#0B0B0C]/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag and checkout drawer"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-md flex-col border-l border-[#F5F2EB]/15 bg-[#0E0E10]/85 shadow-[-24px_0_70px_rgba(0,0,0,0.82)] backdrop-blur-3xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F5F2EB]/[0.09] px-5 py-4">
              <div className="flex items-center gap-2.5">
                {view === "checkout" && (
                  <button
                    type="button"
                    onClick={() => {
                      setView("cart");
                      setErrorMsg(null);
                    }}
                    aria-label="Back to bag"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.05] text-[#F5F2EB]/75 hover:border-[#D4A853] hover:text-[#F5F2EB]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-base font-bold tracking-tight text-[#F5F2EB]">
                    {view === "cart" && "Your Bag"}
                    {view === "checkout" && "Cash on Delivery"}
                    {view === "receipt" && "Order Confirmed"}
                  </h2>
                  <p className="text-[11px] text-[#F5F2EB]/45">
                    {view === "cart" &&
                      (hasWaterBottle
                        ? "Complimentary Tea Cup unlocked"
                        : "Add any bottle to unlock a Free Tea Cup")}
                    {view === "checkout" && "Pay cash upon doorstep delivery"}
                    {view === "receipt" && "Labour Bottles • TITAN HYDRA"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.05] text-[#F5F2EB]/65 transition-colors hover:border-[#D4A853] hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* VIEW 1: CART */}
            {view === "cart" && (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A853]/30 bg-[#D4A853]/10 text-[#D4A853]">
                        <ShoppingBag className="h-6 w-6" />
                      </div>
                      <h3 className="font-display mt-4 text-lg font-bold text-[#F5F2EB]">
                        Your bag is empty
                      </h3>
                      <p className="mt-1.5 max-w-xs text-sm text-[#F5F2EB]/55">
                        Add any TITAN HYDRA bottle from Rs. 200 to unlock a
                        complimentary ceramic Hero Tea Cup (Rs. 0).
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="font-display mt-6 rounded-full bg-[#F5F2EB] px-6 py-2.5 text-xs font-bold tracking-wider text-[#0B0B0C] uppercase hover:bg-[#D4A853]"
                      >
                        Explore Collection
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3">
                        <AnimatePresence initial={false}>
                          {items.map((item) => {
                            const cMeta = COLOR_MAP[item.color];
                            return (
                              <motion.div
                                key={item.key}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: 30 }}
                                className="flex items-center gap-3.5 rounded-2xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.04] p-3 backdrop-blur-md"
                              >
                                <div className="flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F5F2EB]/10 bg-[#101012]">
                                  <BottlePreview
                                    shape={item.product.bottle_shape}
                                    color={item.color}
                                    size="sm"
                                    className="h-16 w-14"
                                  />
                                </div>

                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-semibold text-[#F5F2EB]">
                                    {item.product.name}
                                  </p>
                                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#F5F2EB]/50">
                                    <span
                                      className="h-2.5 w-2.5 rounded-full border border-[#F5F2EB]/40"
                                      style={{ backgroundColor: cMeta.hex }}
                                    />
                                    <span>{cMeta.name}</span>
                                    <span>•</span>
                                    <span>Rs. {item.product.price}</span>
                                  </div>

                                  <div className="mt-2.5 flex items-center justify-between">
                                    <div className="flex items-center rounded-full border border-[#F5F2EB]/14 bg-[#0B0B0C]/55">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateQuantity(item.key, -1)
                                        }
                                        aria-label="Decrease quantity"
                                        className="p-1.5 text-[#F5F2EB]/55 hover:text-[#F5F2EB]"
                                      >
                                        <Minus className="h-3 w-3" />
                                      </button>
                                      <span className="w-7 text-center text-xs font-semibold text-[#F5F2EB] tabular-nums">
                                        {item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          updateQuantity(item.key, 1)
                                        }
                                        aria-label="Increase quantity"
                                        className="p-1.5 text-[#F5F2EB]/55 hover:text-[#F5F2EB]"
                                      >
                                        <Plus className="h-3 w-3" />
                                      </button>
                                    </div>

                                    <div className="flex items-center gap-2">
                                      <span className="font-display text-sm font-bold text-[#F5F2EB] tabular-nums">
                                        Rs. {item.product.price * item.quantity}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => removeItem(item.key)}
                                        aria-label={`Remove ${item.product.name}`}
                                        className="rounded-full p-1.5 text-[#F5F2EB]/40 transition-colors hover:bg-[#F5F2EB]/10 hover:text-[#F5F2EB]"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>
                      </div>

                      {/* COMPLIMENTARY TEA CUP UNLOCK */}
                      {hasWaterBottle ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="glass-gold rounded-2xl p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A853] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0B0B0C] uppercase">
                                <Gift className="h-3 w-3" />
                                Complimentary Gift
                              </span>
                              <h3 className="font-display mt-1.5 text-sm font-bold text-[#F5F2EB]">
                                Claim Your FREE Tea Cup
                              </h3>
                              <p className="text-[11px] text-[#F5F2EB]/65">
                                Choose 1 of 10 Hero Tea Cups —{" "}
                                <strong className="text-[#D4A853]">
                                  Rs. 0 / FREE
                                </strong>
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setShowAllCups((v) => !v)}
                              className="flex items-center gap-1 rounded-full border border-[#F5F2EB]/15 bg-[#0B0B0C]/50 px-2.5 py-1 text-[10px] font-medium text-[#F5F2EB]/80 hover:border-[#D4A853]"
                            >
                              {showAllCups ? (
                                <>
                                  Hide <ChevronUp className="h-3 w-3" />
                                </>
                              ) : (
                                <>
                                  Choose <ChevronDown className="h-3 w-3" />
                                </>
                              )}
                            </button>
                          </div>

                          {freeTeaCup && (
                            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#D4A853]/45 bg-[#0B0B0C]/60 p-2.5">
                              <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#101012]">
                                <BottlePreview
                                  shape="teacup"
                                  color={freeTeaCupColor}
                                  size="sm"
                                  className="h-12 w-10"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold text-[#F5F2EB]">
                                  {freeTeaCup.name}
                                </p>
                                <div className="flex items-center gap-2 text-[11px]">
                                  <span className="font-bold text-[#D4A853]">
                                    Rs. 0 / FREE
                                  </span>
                                  <span className="text-[#F5F2EB]/35 line-through">
                                    Rs. {freeTeaCup.price}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={clearFreeTeaCup}
                                className="rounded-full px-2.5 py-1 text-[10px] font-medium text-[#F5F2EB]/55 hover:bg-[#F5F2EB]/10 hover:text-[#F5F2EB]"
                              >
                                Remove
                              </button>
                            </div>
                          )}

                          {showAllCups && (
                            <div className="mt-3 grid max-h-56 grid-cols-2 gap-2 overflow-y-auto pr-1">
                              {teaCups.map((cup) => {
                                const selected = freeTeaCup?.id === cup.id;
                                return (
                                  <button
                                    key={cup.id}
                                    type="button"
                                    onClick={() =>
                                      selectFreeTeaCup(cup, cup.defaultColor)
                                    }
                                    className={`flex items-center gap-2 rounded-xl border p-2 text-left transition-all ${
                                      selected
                                        ? "border-[#D4A853] bg-[#D4A853]/16"
                                        : "border-[#F5F2EB]/10 bg-[#0B0B0C]/45 hover:border-[#D4A853]/45"
                                    }`}
                                  >
                                    <div className="flex h-11 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#101012]">
                                      <BottlePreview
                                        shape="teacup"
                                        color={cup.defaultColor}
                                        size="sm"
                                        className="h-11 w-9"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="line-clamp-2 text-[10px] font-medium leading-tight text-[#F5F2EB]">
                                        {cup.name.replace("TITAN HYDRA ", "")}
                                      </p>
                                      <div className="mt-1 flex items-center gap-1">
                                        <span className="text-[10px] font-bold text-[#D4A853]">
                                          FREE
                                        </span>
                                        <span className="text-[9px] text-[#F5F2EB]/35 line-through">
                                          Rs.{cup.price}
                                        </span>
                                        {selected && (
                                          <Check className="ml-auto h-3.5 w-3.5 text-[#D4A853]" />
                                        )}
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </motion.div>
                      ) : (
                        <div className="rounded-2xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.04] p-3.5 text-xs text-[#F5F2EB]/65">
                          Add any water bottle (from Rs. 200) to unlock 1 of 10
                          ceramic Tea Cups for{" "}
                          <strong className="text-[#D4A853]">Rs. 0 / FREE</strong>.
                        </div>
                      )}
                    </>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-[#F5F2EB]/[0.09] bg-[#0B0B0C]/70 p-5 backdrop-blur-xl">
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#F5F2EB]/55">
                        <span>Subtotal</span>
                        <span className="font-medium text-[#F5F2EB] tabular-nums">
                          Rs. {subtotal}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#F5F2EB]/55">
                        <span>Cash on Delivery</span>
                        <span className="font-semibold text-[#D4A853]">FREE</span>
                      </div>
                      {hasWaterBottle && freeTeaCup && (
                        <div className="flex justify-between text-[#D4A853]">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <Gift className="h-3.5 w-3.5" />
                            Complimentary Tea Cup
                          </span>
                          <span className="font-semibold">
                            Rs. 0 (Saved Rs. {freeGiftSavings})
                          </span>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between border-t border-[#F5F2EB]/[0.09] pt-3">
                        <span className="font-display text-sm font-bold text-[#F5F2EB]">
                          Total
                        </span>
                        <span className="font-display text-xl font-bold text-[#F5F2EB] tabular-nums">
                          Rs. {totalAmount}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setView("checkout")}
                      className="font-display mt-4 flex w-full items-center justify-center rounded-full bg-[#D4A853] py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:bg-[#E2BA68]"
                    >
                      Proceed to Checkout — Rs. {totalAmount}
                    </motion.button>
                  </div>
                )}
              </>
            )}

            {/* VIEW 2: CHECKOUT */}
            {view === "checkout" && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="flex flex-1 flex-col overflow-hidden"
              >
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  <div className="rounded-2xl border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.04] p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#F5F2EB]/60">
                        {items.reduce((s, i) => s + i.quantity, 0)} item(s)
                        {hasWaterBottle && freeTeaCup ? " + 1 Free Tea Cup" : ""}
                      </span>
                      <span className="font-display text-base font-bold text-[#F5F2EB] tabular-nums">
                        Rs. {totalAmount}
                      </span>
                    </div>
                    {hasWaterBottle && freeTeaCup && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#D4A853]">
                        <Gift className="h-3.5 w-3.5" />
                        Complimentary Gift: {freeTeaCup.name} (Rs. 0)
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F5F2EB]/65"
                    >
                      <User className="h-3.5 w-3.5 text-[#D4A853]" />
                      Customer Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F5F2EB]/65"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D4A853]" />
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-1234567"
                      className="w-full rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F5F2EB]/65"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#D4A853]" />
                      Shipping Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street, Area, City"
                      className="w-full resize-none rounded-xl border border-[#F5F2EB]/14 bg-[#F5F2EB]/[0.04] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder-[#F5F2EB]/30 focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-[#F5F2EB]/65">
                      Payment Method
                    </span>
                    <div className="glass-gold flex items-center gap-3 rounded-2xl p-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4A853]/18 text-[#D4A853]">
                        <Banknote className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#F5F2EB]">
                          Cash on Delivery
                        </p>
                        <p className="text-[11px] text-[#F5F2EB]/60">
                          Pay Rs. {totalAmount} at your doorstep
                        </p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-[#D4A853]" />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-[#F5F2EB]/25 bg-[#F5F2EB]/10 px-3.5 py-2.5 text-xs font-medium text-[#F5F2EB]">
                      {errorMsg}
                    </div>
                  )}
                </div>

                <div className="border-t border-[#F5F2EB]/[0.09] bg-[#0B0B0C]/70 p-5">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.015 }}
                    whileTap={{ scale: submitting ? 1 : 0.98 }}
                    className="font-display flex w-full items-center justify-center gap-2 rounded-full bg-[#D4A853] py-3.5 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        Confirm COD Order — Rs. {totalAmount}
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            )}

            {/* VIEW 3: RECEIPT */}
            {view === "receipt" && receipt && (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A853] bg-[#D4A853]/14 text-[#D4A853]"
                    >
                      <CheckCircle2 className="h-7 w-7" />
                    </motion.div>
                    <h3 className="font-display mt-3 text-xl font-bold text-[#F5F2EB]">
                      Order Confirmed
                    </h3>
                    <p className="mt-1 text-xs text-[#F5F2EB]/55">
                      Your TITAN HYDRA order is prepared for dispatch.
                    </p>
                  </div>

                  <div className="space-y-3 rounded-2xl border border-[#F5F2EB]/12 bg-[#F5F2EB]/[0.04] p-4 text-xs">
                    <div className="flex items-center justify-between border-b border-[#F5F2EB]/[0.08] pb-2.5">
                      <span className="text-[#F5F2EB]/50">Order ID</span>
                      <span className="font-mono font-semibold text-[#D4A853]">
                        {receipt.orderId.slice(0, 18).toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                      <div>
                        <span className="block text-[#F5F2EB]/45">Customer</span>
                        <span className="font-semibold text-[#F5F2EB]">
                          {receipt.customerName}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#F5F2EB]/45">Phone</span>
                        <span className="font-semibold text-[#F5F2EB]">
                          {receipt.phone}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-[#F5F2EB]/45">Address</span>
                        <span className="text-[#F5F2EB]/80">{receipt.address}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-[#F5F2EB]/45">Payment</span>
                        <span className="font-semibold text-[#D4A853]">
                          {receipt.paymentMethod}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-[#F5F2EB]/[0.08] pt-2.5">
                      <ul className="space-y-1.5">
                        {receipt.items.map((item, idx) => (
                          <li
                            key={`${item.name}-${idx}`}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <span className="truncate text-[#F5F2EB]/80">
                              {item.quantity}× {item.name} ({COLOR_MAP[item.color].name})
                            </span>
                            <span className="shrink-0 font-semibold text-[#F5F2EB] tabular-nums">
                              Rs. {item.price * item.quantity}
                            </span>
                          </li>
                        ))}
                        {receipt.freeTeaCup && (
                          <li className="flex items-center justify-between gap-2 rounded-lg bg-[#D4A853]/12 px-2 py-1 text-[11px] text-[#D4A853]">
                            <span className="truncate font-medium">
                              1× {receipt.freeTeaCup.name} (Complimentary)
                            </span>
                            <span className="shrink-0 font-bold">Rs. 0</span>
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-[#F5F2EB]/[0.08] pt-2.5">
                      <span className="font-display text-xs font-bold text-[#F5F2EB] uppercase">
                        Total (COD)
                      </span>
                      <span className="font-display text-lg font-bold text-[#F5F2EB] tabular-nums">
                        Rs. {receipt.totalAmount}
                      </span>
                    </div>
                  </div>
                </motion.div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="font-display mt-6 w-full rounded-full bg-[#F5F2EB] py-3 text-xs font-bold tracking-[0.14em] text-[#0B0B0C] uppercase hover:bg-[#D4A853]"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
