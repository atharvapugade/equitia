"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";
import { INGREDIENTS, SKIN_CONCERNS } from "@/data/ingredients";
import { getWooCommerceAddToCartUrl } from "@/lib/woocommerce";

export default function ProductDetailClient({ product }) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("ingredients");

  const handleAdd = () => {
    addItem(product, qty, { openDrawer: true });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const prevImage = () =>
    setSelectedImage(
      (i) => (i - 1 + product.images.length) % product.images.length
    );
  const nextImage = () =>
    setSelectedImage((i) => (i + 1) % product.images.length);

  const productConcerns = SKIN_CONCERNS.filter((c) =>
    product.concerns.includes(c.slug)
  );
  const productIngredients = INGREDIENTS.filter((ing) =>
    product.ingredientSlugs.includes(ing.slug)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left Column: Uncropped 1:1 Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div
          className={`relative aspect-square border border-hairline rounded-sm overflow-hidden transition-colors ${
            selectedImage === 0 ? "bg-[#DFDFDF]" : "bg-white"
          }`}
        >
          <Image
            src={product.images[selectedImage]?.src || product.images[0].src}
            alt={product.images[selectedImage]?.alt || product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-3 sm:p-4"
          />

          {product.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
          {product.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSelectedImage(i)}
              aria-label={`View image ${i + 1} of ${product.name}`}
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
                sizes="110px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Info & Purchase */}
      <div className="lg:col-span-6 space-y-6">
        {/* Category & Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href={`/shop?category=${product.categorySlug}`}
            className="px-2.5 py-1 bg-beige border border-hairline text-ink font-medium rounded-sm hover:border-olive transition-colors"
          >
            {product.category}
          </Link>
          {product.badges.map((badge) => (
            <span
              key={badge}
              className="px-2.5 py-1 bg-sage text-olive font-medium rounded-sm"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Title & Clinical Equation */}
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-ink leading-[1.1] tracking-tight">
            {product.name}
          </h1>
          <p className="mt-2.5 text-xs uppercase tracking-[0.16em] text-olive font-semibold">
            The Clinical Equation: {product.clinicalEquation}
          </p>
        </div>

        {/* Price + Verified Rating */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline">
          <div className="flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-semibold text-ink">
              {formatINR(product.price)}
            </span>
            <span className="text-sm text-ink-secondary">
              Net {product.size} • Incl. of all taxes
            </span>
          </div>

          {product.rating && product.reviewCount > 0 && (
            <div className="inline-flex items-center gap-1.5 text-sm text-ink bg-white border border-hairline px-3 py-1.5 rounded-sm">
              <Star className="w-4 h-4 fill-olive text-olive" />
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-ink-muted">
                ({product.reviewCount} verified review)
              </span>
            </div>
          )}
        </div>

        {/* Description & Highlights */}
        <div className="space-y-4">
          <p className="text-base text-ink-secondary leading-relaxed">
            {product.shortDescription}
          </p>

          <div className="bg-white border border-hairline rounded-sm p-5 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-ink-muted font-medium">
              How It Supports Your Skin
            </p>
            <ul className="space-y-2.5">
              {product.highlights.map((item) => (
                <li
                  key={item.title}
                  className="text-sm text-ink-secondary leading-relaxed"
                >
                  <strong className="text-ink">{item.title}:</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quantity & Add to Cart */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="inline-flex items-center justify-between sm:justify-start border border-hairline bg-white rounded-sm">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-4 py-3.5 text-ink-secondary hover:text-ink"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 text-sm font-medium text-ink">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="px-4 py-3.5 text-ink-secondary hover:text-ink"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 py-3.5 px-6 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors inline-flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag — {formatINR(product.price * qty)}
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary bg-sage/55 border border-hairline rounded-sm px-4 py-2.5">
            <span>
              Bundle Savings: <strong>5% off</strong> 1 item •{" "}
              <strong>15% off</strong> 2+ items
            </span>
            <a
              href={getWooCommerceAddToCartUrl(product.id, qty)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-olive font-medium hover:underline underline-offset-4"
            >
              Order directly on equitia.in
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Skin Concerns & Key Ingredients Links */}
        {(productConcerns.length > 0 || productIngredients.length > 0) && (
          <div className="space-y-2 pt-1">
            {productConcerns.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted">Suitable for:</span>
                {productConcerns.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/shop?concern=${c.slug}`}
                    className="text-xs px-2.5 py-1 bg-white border border-hairline rounded-sm text-ink-secondary hover:border-olive hover:text-olive transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
            {productIngredients.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted">Key Actives:</span>
                {productIngredients.map((ing) => (
                  <Link
                    key={ing.slug}
                    href={`/ingredients#${ing.slug}`}
                    className="text-xs px-2.5 py-1 bg-ivory border border-hairline rounded-sm text-olive font-medium hover:border-olive transition-colors"
                  >
                    {ing.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Editorial Accordions */}
        <div className="border-t border-hairline divide-y divide-hairline">
          {/* Ingredients */}
          <div>
            <button
              type="button"
              onClick={() =>
                setOpenAccordion(
                  openAccordion === "ingredients" ? "" : "ingredients"
                )
              }
              aria-expanded={openAccordion === "ingredients"}
              className="w-full py-4 flex items-center justify-between text-left"
            >
              <span className="text-sm font-semibold text-ink">
                Full Ingredients &amp; Texture
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-secondary transition-transform duration-200 ${
                  openAccordion === "ingredients" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "ingredients" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 space-y-3 text-sm text-ink-secondary leading-relaxed">
                    <p>
                      <strong className="text-ink">How It Works:</strong>{" "}
                      {product.howItWorks}
                    </p>
                    <p>
                      <strong className="text-ink">Texture &amp; Feel:</strong>{" "}
                      {product.textureAndFeel}
                    </p>
                    <p>
                      <strong className="text-ink">Details:</strong>{" "}
                      {product.details}
                    </p>
                    <p>
                      <strong className="text-ink">Ingredients:</strong>{" "}
                      {product.fullIngredients}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Usage */}
          <div>
            <button
              type="button"
              onClick={() =>
                setOpenAccordion(openAccordion === "usage" ? "" : "usage")
              }
              aria-expanded={openAccordion === "usage"}
              className="w-full py-4 flex items-center justify-between text-left"
            >
              <span className="text-sm font-semibold text-ink">
                How to Use
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-secondary transition-transform duration-200 ${
                  openAccordion === "usage" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "usage" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ol className="pb-5 space-y-2 list-decimal list-inside text-sm text-ink-secondary leading-relaxed">
                    {product.usageInstructions.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* FAQs */}
          <div>
            <button
              type="button"
              onClick={() =>
                setOpenAccordion(openAccordion === "faqs" ? "" : "faqs")
              }
              aria-expanded={openAccordion === "faqs"}
              className="w-full py-4 flex items-center justify-between text-left"
            >
              <span className="text-sm font-semibold text-ink">
                Frequently Asked Questions
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-secondary transition-transform duration-200 ${
                  openAccordion === "faqs" ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {openAccordion === "faqs" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 space-y-4">
                    {product.faqs.map((faq) => (
                      <div key={faq.q} className="space-y-1">
                        <p className="text-sm font-medium text-ink">{faq.q}</p>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Suitability Disclaimer Note */}
        <div className="p-4 bg-beige/70 border border-hairline rounded-sm flex items-start gap-3 text-xs text-ink-secondary leading-relaxed">
          <ShieldCheck className="w-4 h-4 text-olive shrink-0 mt-0.5" />
          <p>
            <strong className="text-ink">Patch Test Advisory:</strong>{" "}
            Individual results vary depending on skin type and usage patterns.
            Review the ingredient list carefully and perform a patch test before
            full application.{" "}
            <Link
              href="/return-refund#product-suitability"
              className="text-olive underline underline-offset-4"
            >
              Read suitability policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
