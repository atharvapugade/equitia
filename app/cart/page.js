"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";
import { WOOCOMMERCE_CONFIG, getWooCommerceAddToCartUrl } from "@/lib/woocommerce";

export default function CartPage() {
  const {
    items,
    hydrated,
    itemCount,
    subtotal,
    discountAmount,
    estimatedTotal,
    discountLabel,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
              Your Selection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
              Shopping Bag
            </h1>
          </div>
          {hydrated && items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-ink-secondary hover:text-ink underline underline-offset-4 self-start sm:self-auto"
            >
              Clear bag
            </button>
          )}
        </div>

        {!hydrated ? (
          <div className="bg-white border border-hairline rounded-sm p-12 text-center text-sm text-ink-secondary">
            Loading your shopping bag...
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-hairline rounded-sm p-12 sm:p-16 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-ink-muted" />
            </div>
            <h2 className="font-serif text-3xl font-medium text-ink">
              Your shopping bag is currently empty
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary max-w-md mx-auto">
              Explore our gentle, science-backed cleansers, serums, daily cream,
              and hair touch-up care.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
            >
              Return to Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items Table */}
            <div className="lg:col-span-8 bg-white border border-hairline rounded-sm divide-y divide-hairline">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative w-24 h-28 rounded-sm overflow-hidden bg-[#DFDFDF] border border-hairline shrink-0"
                  >
                    <Image
                      src={item.images[0].src}
                      alt={item.images[0].alt}
                      fill
                      sizes="96px"
                      className="object-contain p-1.5"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      {item.category} • {item.size}
                    </p>
                    <Link
                      href={`/product/${item.slug}`}
                      className="font-serif text-2xl font-medium text-ink hover:text-olive transition-colors block"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-ink-secondary">
                      Unit price: {formatINR(item.price)}
                    </p>
                    <a
                      href={getWooCommerceAddToCartUrl(item.id, item.quantity)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-olive hover:underline underline-offset-4 pt-1"
                    >
                      Add directly on equitia.in
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="inline-flex items-center border border-hairline rounded-sm bg-ivory">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2.5 text-ink-secondary hover:text-ink"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 text-sm font-medium text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2.5 text-ink-secondary hover:text-ink"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-base font-semibold text-ink min-w-[90px] text-right">
                      {formatINR(item.lineTotal)}
                    </span>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-ink-muted hover:text-ink transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Column */}
            <aside className="lg:col-span-4 bg-white border border-hairline rounded-sm p-6 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Order Summary
              </h2>

              <div className="p-3.5 bg-sage/60 border border-hairline rounded-sm text-xs text-olive">
                {itemCount === 1
                  ? "5% off unlocked! Add 1 more product to unlock 15% off."
                  : "15% bundle savings unlocked for 2+ products."}
              </div>

              <div className="space-y-2.5 text-sm pt-2 border-t border-hairline">
                <div className="flex justify-between text-ink-secondary">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-olive">
                    <span>{discountLabel}</span>
                    <span>−{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-semibold text-ink pt-3 border-t border-hairline">
                  <span>Estimated Total</span>
                  <span>{formatINR(estimatedTotal)}</span>
                </div>
              </div>

              <a
                href={WOOCOMMERCE_CONFIG.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors inline-flex items-center justify-center gap-2"
              >
                Continue to equitia.in Checkout
                <ExternalLink className="w-4 h-4" />
              </a>

              <p className="text-xs text-ink-muted leading-relaxed">
                This redesigned storefront persists your bag locally. Checkout
                and payment processing are handled on the official WooCommerce
                store at{" "}
                <a
                  href="https://equitia.in/checkout/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-olive underline underline-offset-4"
                >
                  equitia.in/checkout
                </a>
                .
              </p>

              <Link
                href="/shop"
                className="block text-center text-xs font-medium text-olive hover:underline underline-offset-4"
              >
                ← Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
