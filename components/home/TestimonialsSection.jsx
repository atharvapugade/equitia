"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { BRAND } from "@/data/brand";
import { EASE_LUXURY, RevealSection } from "@/components/motion/MotionPrimitives";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const items = BRAND.testimonials;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const active = items[index];

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Real Feedback
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
            What Our Customers Have to Say
          </h2>
        </RevealSection>

        <div className="bg-white border border-hairline rounded-sm p-7 sm:p-12 relative">
          <Quote className="w-8 h-8 text-olive/20 mb-6" />

          <div className="min-h-[150px] sm:min-h-[130px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE_LUXURY }}
                className="space-y-5 w-full"
              >
                <p className="font-serif text-xl sm:text-2xl lg:text-[26px] text-ink leading-relaxed font-normal">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-hairline">
                  <div>
                    <cite className="not-italic text-sm font-semibold text-ink">
                      {active.name}
                    </cite>
                    <p className="text-xs text-ink-secondary mt-0.5">
                      Verified feedback on{" "}
                      <Link
                        href="/product/gray-hair"
                        className="text-olive hover:underline underline-offset-4"
                      >
                        {active.product}
                      </Link>
                    </p>
                  </div>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-7 bg-olive" : "w-2 bg-hairline hover:bg-ink-muted"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
