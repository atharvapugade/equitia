"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { PRODUCTS } from "@/data/products";

const STORAGE_KEY = "equitia_cart_v1";
const CART_EVENT = "equitia-cart-change";
const EMPTY_ARRAY = [];

let cachedRaw = null;
let cachedParsed = EMPTY_ARRAY;

function validateItems(rawList) {
  if (!Array.isArray(rawList)) return EMPTY_ARRAY;
  return rawList
    .map((entry) => {
      const product = PRODUCTS.find(
        (p) => p.id === entry.id || p.slug === entry.slug
      );
      if (!product) return null;
      const qty = Math.max(1, Math.min(99, Number(entry.quantity) || 1));
      return { id: product.id, slug: product.slug, quantity: qty };
    })
    .filter(Boolean);
}

function getCartSnapshot() {
  if (typeof window === "undefined") return EMPTY_ARRAY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) || "[]";
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedParsed = validateItems(JSON.parse(raw));
    }
    return cachedParsed;
  } catch {
    return EMPTY_ARRAY;
  }
}

function getServerSnapshot() {
  return EMPTY_ARRAY;
}

function subscribeCart(callback) {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(CART_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CART_EVENT, onChange);
  };
}

function writeCartStorage(nextItems) {
  try {
    const raw = JSON.stringify(nextItems);
    cachedRaw = raw;
    cachedParsed = nextItems;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

const subscribeHydrated = () => () => {};
const getHydratedSnapshot = () => true;
const getHydratedServerSnapshot = () => false;

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    subscribeHydrated,
    getHydratedSnapshot,
    getHydratedServerSnapshot
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const detailedItems = useMemo(() => {
    return items
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          ...product,
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [items]);

  const itemCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  // Verified Equitia tiered bundle offer from equitia.in:
  // Buy any 1 product -> 5% off; Buy any 2+ products -> 15% off
  const discountRate = itemCount >= 2 ? 0.15 : itemCount === 1 ? 0.05 : 0;
  const discountAmount = Math.round(subtotal * discountRate * 100) / 100;
  const estimatedTotal = Math.max(0, Math.round((subtotal - discountAmount) * 100) / 100);
  const discountLabel =
    itemCount >= 2
      ? "Bundle Offer (2+ Products · 15% Off)"
      : itemCount === 1
      ? "Single Product Offer (5% Off)"
      : null;

  const addItem = useCallback((product, quantity = 1, { openDrawer = true } = {}) => {
    const safeQty = Math.max(1, Math.min(99, Number(quantity) || 1));
    const current = getCartSnapshot();
    const idx = current.findIndex((i) => i.id === product.id);
    let next;
    if (idx > -1) {
      next = [...current];
      next[idx] = {
        ...next[idx],
        quantity: Math.min(99, next[idx].quantity + safeQty),
      };
    } else {
      next = [...current, { id: product.id, slug: product.slug, quantity: safeQty }];
    }
    writeCartStorage(next);
    if (openDrawer) setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((productId) => {
    const current = getCartSnapshot();
    writeCartStorage(current.filter((item) => item.id !== productId));
  }, []);

  const updateQuantity = useCallback(
    (productId, nextQty) => {
      if (nextQty <= 0) {
        removeItem(productId);
        return;
      }
      const safeQty = Math.max(1, Math.min(99, Number(nextQty) || 1));
      const current = getCartSnapshot();
      writeCartStorage(
        current.map((item) =>
          item.id === productId ? { ...item, quantity: safeQty } : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => writeCartStorage([]), []);

  const value = {
    items: detailedItems,
    hydrated,
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    estimatedTotal,
    discountLabel,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    quickViewProduct,
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
