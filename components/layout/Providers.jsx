"use client";

import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickViewModal from "@/components/product/QuickViewModal";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        {children}
        <CartDrawer />
        <QuickViewModal />
      </CartProvider>
    </MotionConfig>
  );
}
