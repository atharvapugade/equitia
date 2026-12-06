"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MODEL_STORIES = [
  {
    id: "serum",
    step: "Step 01 · Treat",
    title: "Targeted Active Serums",
    caption: "Lightweight clinical drops for even tone & clarity",
    image: "/images/models/model-serum-dropper.jpg",
    alt: "Model applying Equitia clinical facial serum with dropper",
    href: "/product/brightening",
    productLabel: "Brightening Serum",
  },
  {
    id: "cleanser",
    step: "Step 02 · Cleanse",
    title: "Balanced Daily Cleansing",
    caption: "Gentle pH-balanced wash without stripping moisture",
    image: "/images/models/model-cleanser-hold.jpg",
    alt: "Model holding Equitia Anti Acne Face Cleanser bottle",
    href: "/product/anti-acne",
    productLabel: "Anti Acne Cleanser",
  },
  {
    id: "cream",
    step: "Step 03 · Protect",
    title: "Everyday Barrier Care",
    caption: "Breathable hydration & daily skin protection",
    image: "/images/models/model-cream-apply.jpg",
    alt: "Model applying Equitia skincare cream",
    href: "/product/beauty_benefit_cream",
    productLabel: "Beauty Benefit Cream",
  },
  {
    id: "haircare",
    step: "Step 04 · Nourish",
    title: "Scalp & Hair Rituals",
    caption: "Clean, sulfate-free care for stronger strands",
    image: "/images/models/model-haircare-hold.jpg",
    alt: "Model holding Equitia nourishing hair care bottle",
    href: "/product/anti-acne-2",
    productLabel: "Hair Care Range",
  },
];

export default function ModelShowcaseSection() {
  return (
    <section className="py-14 sm:py-20 bg-cream border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive font-semibold mb-2">
              Real Skin · Daily Rituals
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-ink tracking-tight">
              Equitia in Everyday Routines
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-olive hover:text-ink transition-colors self-start sm:self-auto"
          >
            Shop Full Routine <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {MODEL_STORIES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-hairline shadow-xs hover:shadow-md transition-all duration-300"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand/30">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="inline-block text-[10px] uppercase tracking-[0.16em] font-medium text-white/85 mb-1">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-3 sm:p-4 flex items-center justify-between gap-2 bg-white">
                <div className="min-w-0">
                  <p className="text-xs text-ink-secondary line-clamp-1">
                    {item.caption}
                  </p>
                  <p className="text-[11px] font-semibold text-olive mt-0.5 truncate">
                    {item.productLabel}
                  </p>
                </div>
                <span className="shrink-0 w-7 h-7 rounded-full border border-hairline flex items-center justify-center text-ink group-hover:bg-olive group-hover:text-white group-hover:border-olive transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
