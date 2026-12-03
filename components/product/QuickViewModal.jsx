"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Star, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";

function QuickViewContent({ product, closeQuickView, addItem }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-3xl bg-ivory border border-hairline rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
    >
      <button
        type="button"
        onClick={closeQuickView}
        aria-label="Close quick view"
        className="absolute top-4 right-4 z-20 p-2 bg-white/90 border border-hairline rounded-full text-ink-secondary hover:text-ink"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left Gallery */}
        <div className="bg-beige/50 p-5 flex flex-col gap-3">
          <div
            className={`relative aspect-square border border-hairline rounded-sm overflow-hidden ${
              selectedImage === 0 ? "bg-[#DFDFDF]" : "bg-white"
            }`}
          >
            <Image
              src={product.images[selectedImage]?.src || product.images[0].src}
              alt={product.images[selectedImage]?.alt || product.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-contain p-2"
            />
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedImage(i)}
                className={`relative aspect-square rounded-sm overflow-hidden border transition-all ${
                  i === 0 ? "bg-[#DFDFDF]" : "bg-white"
                } ${
                  selectedImage === i
                    ? "border-olive ring-1 ring-olive"
                    : "border-hairline opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="64px"
                  className="object-contain p-0.5"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
              <span>{product.category}</span>
              <span>•</span>
              <span>{product.size}</span>
              {product.rating && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-ink">
                    <Star className="w-3.5 h-3.5 fill-olive text-olive" />
                    {product.rating.toFixed(1)} ({product.reviewCount})
                  </span>
                </>
              )}
            </div>

            <div>
              <h2 className="font-serif text-3xl font-medium text-ink">
                {product.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.14em] text-olive font-medium mt-1.5">
                {product.clinicalEquation}
              </p>
            </div>

            <p className="text-xl font-semibold text-ink">
              {formatINR(product.price)}
            </p>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {product.shortDescription}
            </p>

            <ul className="space-y-2 pt-2 border-t border-hairline">
              {product.highlights.slice(0, 2).map((h) => (
                <li key={h.title} className="text-xs text-ink-secondary leading-relaxed">
                  <strong className="text-ink">{h.title}:</strong> {h.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-hairline">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-hairline rounded-sm bg-ivory">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-ink-secondary hover:text-ink"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-medium text-ink">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 text-ink-secondary hover:text-ink"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addItem(product, qty, { openDrawer: true });
                  closeQuickView();
                }}
                className="flex-1 py-3 px-5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
              >
                Add to Bag
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={closeQuickView}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-olive hover:underline underline-offset-4"
            >
              View full ingredients, usage &amp; FAQs
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addItem } = useCart();

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickViewProduct, closeQuickView]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
          />

          <QuickViewContent
            key={quickViewProduct.id}
            product={quickViewProduct}
            closeQuickView={closeQuickView}
            addItem={addItem}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
