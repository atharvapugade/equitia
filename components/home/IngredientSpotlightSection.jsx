"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCTS } from "@/data/products";
import { EASE_LUXURY, RevealSection } from "@/components/motion/MotionPrimitives";

export default function IngredientSpotlightSection() {
  const [activeSlug, setActiveSlug] = useState(INGREDIENTS[0].slug);
  const current =
    INGREDIENTS.find((ing) => ing.slug === activeSlug) || INGREDIENTS[0];
  const linkedProducts = PRODUCTS.filter((p) =>
    current.productSlugs.includes(p.slug)
  );

  return (
    <section className="bg-white border-y border-hairline py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
              The Core Equation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-ink tracking-tight">
              Ingredient Spotlight
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Every Equitia formula begins with purposeful actives chosen to
              support clarity, tone, and barrier balance.
            </p>
          </div>
          <Link
            href="/ingredients"
            className="text-sm font-medium text-olive hover:underline underline-offset-4 shrink-0"
          >
            All ingredient notes →
          </Link>
        </RevealSection>

        {/* Horizontal Pill Navigation (2-col grid on mobile, inline pills on sm+) */}
        <div
          role="tablist"
          aria-label="Core skincare ingredients"
          className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5 mb-7 sm:mb-8"
        >
          {INGREDIENTS.map((ing) => {
            const active = ing.slug === current.slug;
            return (
              <button
                key={ing.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSlug(ing.slug)}
                className={`px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium rounded-sm border transition-colors text-center ${
                  ing.slug === "vitamin-c" ? "col-span-2 sm:col-span-1" : ""
                } ${
                  active
                    ? "bg-olive text-ivory border-olive"
                    : "bg-ivory text-ink border-hairline hover:border-olive/50"
                }`}
              >
                {ing.name}
              </button>
            );
          })}
        </div>

        {/* Active Ingredient Editorial Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            className="grid grid-cols-1 lg:grid-cols-12 bg-ivory border border-hairline rounded-sm overflow-hidden"
          >
            <div
              className={`lg:col-span-5 relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[360px] ${
                current.contain ? "bg-white" : "bg-beige"
              }`}
            >
              <Image
                src={current.image}
                alt={`${current.name} skincare texture`}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className={
                  current.contain ? "object-contain p-8" : "object-cover"
                }
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 bg-sage text-olive font-medium rounded-sm uppercase tracking-[0.12em]">
                    {current.role}
                  </span>
                  <span className="text-ink-secondary">{current.subtitle}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                  {current.name}
                </h3>

                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {current.summary}
                </p>

                <div className="p-4 bg-white border border-hairline rounded-sm">
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-muted mb-1">
                    In Equitia Formulations
                  </p>
                  <p className="text-sm text-ink leading-relaxed">
                    {current.howEquitiaUsesIt}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {linkedProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.slug}`}
                      className="text-xs font-medium px-3 py-1.5 bg-white border border-hairline rounded-sm text-ink hover:border-olive hover:text-olive transition-colors"
                    >
                      {prod.name}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/ingredients#${current.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-olive hover:underline underline-offset-4 shrink-0"
                >
                  Explore {current.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
