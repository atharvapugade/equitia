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
        className="relative w-full bg-white border-b border-hairline"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="relative w-full overflow-hidden">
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

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous hero banner"
            className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/88 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors shadow-sm"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next hero banner"
            className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/88 backdrop-blur-sm border border-hairline flex items-center justify-center text-ink hover:border-olive hover:text-olive transition-colors shadow-sm"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Slide Dots */}
          <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-hairline">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View hero slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-5 sm:w-7 bg-olive"
                    : "w-1.5 sm:w-2 bg-ink/25 hover:bg-ink/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Headline & Dual CTAs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_LUXURY }}
              className="text-xs uppercase tracking-[0.2em] text-olive font-semibold"
            >
              Equitia • Balanced Care for Everyday Skin
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EASE_LUXURY }}
              className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium text-ink leading-[1.08] tracking-tight"
            >
              Skincare That Understands{" "}
              <span className="italic font-normal text-olive">Your Skin.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_LUXURY }}
              className="text-sm sm:text-base text-ink-secondary leading-relaxed"
            >
              Thoughtfully crafted skincare solutions for balanced,
              healthy-looking skin. Discover a routine that feels right for
              you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: EASE_LUXURY }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
              >
                Explore Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/skin-concerns"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-ink/20 text-ink text-sm font-medium rounded-sm hover:bg-beige transition-colors"
              >
                Discover Your Skin Solution
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
