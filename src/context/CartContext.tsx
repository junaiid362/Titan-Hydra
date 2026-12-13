"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  TEA_CUPS,
  type BottleColorId,
  type Product,
} from "@/data/catalog";

export interface CartItem {
  key: string;
  product: Product;
  color: BottleColorId;
  quantity: number;
}

export interface ToastNotice {
  id: number;
  title: string;
  subtitle: string;
  accent: "cyan" | "green" | "volt";
}

interface CartContextValue {
  items: CartItem[];
  freeTeaCup: Product | null;
  freeTeaCupColor: BottleColorId;
  hasWaterBottle: boolean;
  totalBottleCount: number;
  totalItemCount: number;
  subtotal: number;
  totalAmount: number;
  freeGiftSavings: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  badgeBounceKey: number;
  toast: ToastNotice | null;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  addToCart: (product: Product, color: BottleColorId, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  selectFreeTeaCup: (teaCup: Product, color?: BottleColorId) => void;
  clearFreeTeaCup: () => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const STORAGE_KEY = "labour-bottles-titan-hydra-cart-v1";

interface PersistedCart {
  items: CartItem[];
  freeTeaCup: Product | null;
  freeTeaCupColor: BottleColorId;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [freeTeaCup, setFreeTeaCup] = useState<Product | null>(null);
  const [freeTeaCupColor, setFreeTeaCupColor] = useState<BottleColorId>("black");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [badgeBounceKey, setBadgeBounceKey] = useState(0);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate safely from localStorage on client
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedCart;
        if (Array.isArray(parsed.items)) {
          setItems(parsed.items);
        }
        if (parsed.freeTeaCup) {
          setFreeTeaCup(parsed.freeTeaCup);
        }
        if (parsed.freeTeaCupColor) {
          setFreeTeaCupColor(parsed.freeTeaCupColor);
        }
      }
    } catch {
      // Ignore corrupt local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedCart = {
        items,
        freeTeaCup,
        freeTeaCupColor,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [items, freeTeaCup, freeTeaCupColor, hydrated]);

  const hasWaterBottle = useMemo(
    () => items.some((item) => !item.product.is_tea_cup && item.quantity > 0),
    [items]
  );

  // Automatically clear free tea cup if no water bottle remains in cart
  useEffect(() => {
    if (hydrated && !hasWaterBottle && freeTeaCup !== null) {
      setFreeTeaCup(null);
    }
  }, [hasWaterBottle, freeTeaCup, hydrated]);

  // Auto-dismiss toast after 3.2 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (title: string, subtitle: string, accent: ToastNotice["accent"] = "cyan") => {
      setToast({
        id: Date.now(),
        title,
        subtitle,
        accent,
      });
    },
    []
  );

  const addToCart = useCallback(
    (product: Product, color: BottleColorId, quantity = 1) => {
      const key = `${product.id}::${color}`;
      const hadBottleAlready = items.some((i) => !i.product.is_tea_cup);

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { key, product, color, quantity }];
      });

      setBadgeBounceKey((k) => k + 1);

      if (!product.is_tea_cup && !hadBottleAlready) {
        // First water bottle added: notify user about their unlocked FREE Tea Cup!
        showToast(
          "FREE TEA CUP UNLOCKED!",
          `Added ${product.name} (${color.toUpperCase()}). Pick your FREE Tea Cup in cart!`,
          "green"
        );
      } else {
        showToast(
          "Added to Cart",
          `${product.name} — ${color.charAt(0).toUpperCase() + color.slice(1)}`,
          "cyan"
        );
      }
    },
    [items, showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const selectFreeTeaCup = useCallback(
    (teaCup: Product, color?: BottleColorId) => {
      const chosen =
        TEA_CUPS.find((c) => c.id === teaCup.id) ?? teaCup;
      setFreeTeaCup(chosen);
      setFreeTeaCupColor(color ?? chosen.defaultColor);
      setBadgeBounceKey((k) => k + 1);
      showToast(
        "FREE Gift Claimed! (Rs. 0)",
        `${chosen.name} added to your order for FREE`,
        "green"
      );
    },
    [showToast]
  );

  const clearFreeTeaCup = useCallback(() => {
    setFreeTeaCup(null);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setFreeTeaCup(null);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const totalBottleCount = useMemo(
    () =>
      items
        .filter((item) => !item.product.is_tea_cup)
        .reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalItemCount = useMemo(() => {
    const paidCount = items.reduce((sum, item) => sum + item.quantity, 0);
    return paidCount + (hasWaterBottle && freeTeaCup ? 1 : 0);
  }, [items, hasWaterBottle, freeTeaCup]);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const freeGiftSavings = hasWaterBottle && freeTeaCup ? freeTeaCup.price : 0;

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      freeTeaCup: hasWaterBottle ? freeTeaCup : null,
      freeTeaCupColor,
      hasWaterBottle,
      totalBottleCount,
      totalItemCount,
      subtotal,
      totalAmount: subtotal,
      freeGiftSavings,
      isCartOpen,
      isCheckoutOpen,
      badgeBounceKey,
      toast,
      setIsCartOpen,
      setIsCheckoutOpen,
      addToCart,
      updateQuantity,
      removeItem,
      selectFreeTeaCup,
      clearFreeTeaCup,
      clearCart,
      dismissToast,
    }),
    [
      items,
      hasWaterBottle,
      freeTeaCup,
      freeTeaCupColor,
      totalBottleCount,
      totalItemCount,
      subtotal,
      freeGiftSavings,
      isCartOpen,
      isCheckoutOpen,
      badgeBounceKey,
      toast,
      addToCart,
      updateQuantity,
      removeItem,
      selectFreeTeaCup,
      clearFreeTeaCup,
      clearCart,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
