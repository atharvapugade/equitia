"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SKIN_CONCERNS } from "@/data/ingredients";
import { PRODUCTS, formatINR } from "@/data/products";
import { EASE_LUXURY, RevealSection } from "@/components/motion/MotionPrimitives";

export default function SkinConcernSection() {
  const [activeSlug, setActiveSlug] = useState(SKIN_CONCERNS[0].slug);
  const activeConcern =
    SKIN_CONCERNS.find((c) => c.slug === activeSlug) || SKIN_CONCERNS[0];
  const matchingProducts = PRODUCTS.filter((p) =>
    p.concerns.includes(activeConcern.slug)
  );

  return (
    <section className="bg-beige border-y border-hairline py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Discover Your Skin Match
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-ink tracking-tight">
            Shop by Skin Concern
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
            Your skin is unique, and your routine should be too. Select a
            concern to explore targeted Equitia formulations.
          </p>
        </RevealSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Interactive Concern Selector: clean 2-col grid on mobile, vertical list on desktop */}
          <div className="lg:col-span-5 grid grid-cols-2 lg:flex lg:flex-col gap-2">
            {SKIN_CONCERNS.map((concern, index) => {
              const isActive = concern.slug === activeConcern.slug;
              return (
                <button
                  key={concern.slug}
                  type="button"
                  onClick={() => setActiveSlug(concern.slug)}
                  className={`text-left px-3.5 py-3 sm:px-5 sm:py-4 rounded-sm border transition-all duration-200 flex items-center justify-between gap-2 sm:gap-4 ${
                    concern.slug === "dark-spots-pigmentation" ? "col-span-2 lg:col-span-1" : ""
                  } ${
                    isActive
                      ? "bg-white border-olive shadow-[0_6px_20px_rgba(27,30,27,0.04)]"
                      : "bg-white/60 border-hairline hover:bg-white"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink-muted block truncate">
                      0{index + 1} · {concern.shortLabel}
                    </span>
                    <span
                      className={`font-serif text-base sm:text-xl lg:text-2xl font-medium mt-0.5 block truncate ${
                        isActive ? "text-olive" : "text-ink"
                      }`}
                    >
                      {concern.name}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform ${
                      isActive
                        ? "text-olive translate-x-0.5"
                        : "text-ink-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Concern Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeConcern.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_LUXURY }}
                className="bg-white border border-hairline rounded-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative aspect-square sm:aspect-auto sm:min-h-[340px] bg-ivory">
                  <Image
                    src={activeConcern.image}
                    alt={activeConcern.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] bg-sage text-olive font-medium rounded-sm">
                      {activeConcern.shortLabel}
                    </span>
                    <h3 className="font-serif text-3xl font-medium text-ink">
                      {activeConcern.name}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {activeConcern.description}
                    </p>
                    <p className="text-xs text-olive bg-ivory border border-hairline rounded-sm p-3 leading-relaxed">
                      <strong>Routine Guidance:</strong>{" "}
                      {activeConcern.routineTip}
                    </p>
                  </div>

                  {/* Matching Products */}
                  <div className="space-y-2.5 pt-3 border-t border-hairline">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      Recommended Formulas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchingProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/product/${prod.slug}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs bg-ivory border border-hairline rounded-sm hover:border-olive transition-colors"
                        >
                          <span className="font-medium text-ink">
                            {prod.name}
                          </span>
                          <span className="text-olive font-medium">
                            {formatINR(prod.price)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/shop?concern=${activeConcern.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-olive hover:underline underline-offset-4"
                    >
                      Explore {activeConcern.name} Solutions
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
