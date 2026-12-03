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
      {/* Full-Width Seamless Hero Banner Carousel */}
      <div
        className="relative w-full bg-white border-b border-hairline overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
            className="w-full"
          >
            <Link
              href={current.href}
              className="relative block w-full aspect-[2.28/1] sm:aspect-[2.58/1]"
            >
              <Image
                src={current.image}
                alt={current.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-[25%_center] sm:object-contain"
              />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Subtle Desktop/Tablet Arrow Controls */}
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

        {/* Minimal Floating Dots (no bulky mobile bar) */}
        <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-hairline/80">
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

      {/* Centered, Balanced Editorial Intro Strip */}
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-7 sm:py-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_LUXURY }}
          className="space-y-3 sm:space-y-3.5"
        >
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-olive font-semibold">
            Balanced Care for Everyday Skin
          </p>

          <h1 className="font-serif text-[26px] sm:text-4xl lg:text-[42px] font-medium text-ink tracking-tight leading-[1.16]">
            Skincare That Understands{" "}
            <br className="sm:hidden" />
            <span className="italic font-normal text-olive">Your Skin.</span>
          </h1>

          <p className="text-[13px] sm:text-[15px] text-ink-secondary leading-relaxed max-w-lg mx-auto">
            Thoughtfully crafted, science-backed essentials designed for
            healthy-looking skin every day.
          </p>

          <div className="pt-2 grid grid-cols-2 sm:flex sm:items-center sm:justify-center gap-2.5 sm:gap-3.5 max-w-md mx-auto">
            <Link
              href="/shop"
              className="h-11 inline-flex items-center justify-center gap-1.5 px-4 sm:px-7 bg-olive text-ivory text-[13px] sm:text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors whitespace-nowrap"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
            <Link
              href="/skin-concerns"
              className="h-11 inline-flex items-center justify-center px-4 sm:px-7 bg-white border border-hairline text-ink text-[13px] sm:text-sm font-medium rounded-sm hover:border-olive hover:text-olive transition-colors whitespace-nowrap"
            >
              Skin Solutions
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
