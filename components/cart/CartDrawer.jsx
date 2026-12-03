"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";
import { WOOCOMMERCE_CONFIG } from "@/lib/woocommerce";

export default function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    discountAmount,
    estimatedTotal,
    discountLabel,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-ivory border-l border-hairline flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-hairline bg-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-olive" />
                <h2 className="font-serif text-2xl font-medium text-ink">
                  Your Bag
                </h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-beige text-ink-secondary">
                  {itemCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="p-2 -mr-2 text-ink-secondary hover:text-ink transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Verified Tiered Bundle Banner */}
            <div className="px-6 py-2.5 bg-sage/70 border-b border-hairline text-xs text-olive">
              {itemCount === 0 && (
                <span>
                  Equitia Offer: <strong>5% off</strong> any 1 product •{" "}
                  <strong>15% off</strong> any 2+ products
                </span>
              )}
              {itemCount === 1 && (
                <span>
                  <strong>5% Off</strong> unlocked! Add <strong>1 more</strong>{" "}
                  product to unlock <strong>15% Off</strong>.
                </span>
              )}
              {itemCount >= 2 && (
                <span>
                  <strong>15% Bundle Savings</strong> unlocked on your {itemCount}{" "}
                  items.
                </span>
              )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-beige flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-ink-muted" />
                  </div>
                  <p className="font-serif text-2xl text-ink mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-ink-secondary max-w-xs mb-6">
                    Explore our gentle, science-backed cleansers, serums, and
                    everyday skin essentials.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
                  >
                    Explore Products
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="relative w-20 h-22 rounded-sm overflow-hidden bg-[#DFDFDF] border border-hairline shrink-0"
                      >
                        <Image
                          src={item.images[0].src}
                          alt={item.images[0].alt}
                          fill
                          sizes="80px"
                          className="object-contain p-1"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="text-sm font-medium text-ink hover:text-olive transition-colors line-clamp-2"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-ink-muted hover:text-ink p-1 -mr-1 shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-ink-secondary mt-0.5">
                            {item.size} • {formatINR(item.price)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-hairline bg-white rounded-sm">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 text-ink-secondary hover:text-ink"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 text-ink-secondary hover:text-ink"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-medium text-ink">
                            {formatINR(item.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-hairline bg-white px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-ink-secondary">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-olive">
                      <span>{discountLabel}</span>
                      <span>−{formatINR(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-semibold text-ink pt-2 border-t border-hairline">
                    <span>Estimated Total</span>
                    <span>{formatINR(estimatedTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="py-3 px-4 text-center text-sm font-medium border border-ink/25 text-ink rounded-sm hover:bg-beige transition-colors"
                  >
                    View Bag
                  </Link>
                  <a
                    href={WOOCOMMERCE_CONFIG.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 text-center text-sm font-medium bg-olive text-ivory rounded-sm hover:bg-olive-hover transition-colors"
                  >
                    Store Checkout ↗
                  </a>
                </div>
                <p className="text-[11px] text-ink-muted leading-relaxed">
                  Orders are fulfilled through the official Equitia WooCommerce
                  storefront (equitia.in). Final bundle pricing and shipping are
                  confirmed at checkout.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
