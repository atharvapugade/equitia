"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { EASE_LUXURY } from "@/components/motion/MotionPrimitives";

export default function HeroSection() {
  const slides = BRAND.heroSlides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const current = slides[index];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="relative overflow-hidden bg-ivory border-b border-hairline">
      {/* Full-Width Responsive OG Hero Banner Carousel */}
      <div
        className={`relative w-full border-b border-hairline transition-colors duration-300 ${
          current.mobileBg || "bg-white"
        } sm:bg-white`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative w-full min-h-[256px] sm:min-h-0 flex flex-col justify-between overflow-hidden">
          <div className="flex-1 flex items-center sm:block pt-5 pb-3 sm:py-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.45, ease: EASE_LUXURY }}
                className="w-full"
              >
                <Link href={current.href} className="block w-full">
                  <Image
                    src={current.image}
                    alt={current.alt}
                    width={1600}
                    height={640}
                    priority={index === 0}
                    sizes="100vw"
                    className="w-full h-auto block object-contain"
                  />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Controls Bar (below banner image so controls never cover bottles) */}
          <div className="sm:hidden px-4 py-2.5 bg-white/90 backdrop-blur-sm border-t border-hairline/70 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous hero banner"
              className="w-8 h-8 rounded-full bg-white border border-hairline flex items-center justify-center text-ink active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center gap-1 min-w-0">
              <span className="text-[11px] font-medium text-ink truncate max-w-[200px]">
                {current.label}
              </span>
              <div className="flex items-center gap-1.5">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View hero slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-5 bg-olive" : "w-1.5 bg-ink/25"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next hero banner"
              className="w-8 h-8 rounded-full bg-white border border-hairline flex items-center justify-center text-ink active:scale-95 transition-transform"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Desktop / Tablet Overlay Controls */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous hero banner"
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-hairline items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next hero banner"
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-hairline items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-hairline">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View hero slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-olive"
                    : "w-2 bg-ink/25 hover:bg-ink/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Balanced Editorial Brand Bar (complements banner without competing headline) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_LUXURY }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8"
        >
          <div className="space-y-1 max-w-2xl">
            <h1 className="font-serif text-[22px] sm:text-[26px] font-medium text-ink tracking-tight leading-snug">
              Skincare That Understands Your Skin.
            </h1>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
              Thoughtfully crafted skincare solutions for balanced,
              healthy-looking skin. Discover a routine that feels right for you.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-6 py-2.5 sm:py-3 bg-olive text-ivory text-xs sm:text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors whitespace-nowrap"
            >
              Explore Products
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
            <Link
              href="/skin-concerns"
              className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2.5 sm:py-3 bg-white border border-ink/20 text-ink text-xs sm:text-sm font-medium rounded-sm hover:bg-beige transition-colors whitespace-nowrap"
            >
              Skin Solutions
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
