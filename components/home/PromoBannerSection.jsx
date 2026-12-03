"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Tag } from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export default function PromoBannerSection() {
  return (
    <section className="bg-ivory pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-sage/75 border border-hairline rounded-sm overflow-hidden">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-hairline rounded-sm text-xs font-medium text-olive w-fit">
                <Tag className="w-3.5 h-3.5" />
                <span>Equitia Routine Savings</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-ink leading-[1.12] tracking-tight">
                Build a Simple Routine. Save Up to 15%.
              </h2>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-lg">
                Pair your cleanser, serum, or daily cream to simplify your
                everyday skincare while unlocking Equitia&apos;s official tiered
                savings automatically in your bag.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
                <div className="p-4 bg-white border border-hairline rounded-sm">
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Tier 01
                  </p>
                  <p className="font-serif text-2xl font-medium text-ink mt-1">
                    5% Off
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    When you buy any 1 product
                  </p>
                </div>
                <div className="p-4 bg-olive text-ivory border border-olive rounded-sm">
                  <p className="text-xs uppercase tracking-[0.14em] text-ivory/75">
                    Tier 02
                  </p>
                  <p className="font-serif text-2xl font-medium mt-1">
                    15% Off
                  </p>
                  <p className="text-xs text-ivory/85 mt-0.5">
                    When you buy any 2+ products
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors w-full sm:w-auto"
                >
                  Shop the Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Original Equitia Offer Visuals */}
            <div className="lg:col-span-6 p-5 sm:p-7 bg-white/60 border-t lg:border-t-0 lg:border-l border-hairline grid grid-cols-2 gap-3.5 sm:gap-4 items-center">
              <Link
                href="/shop"
                className="relative aspect-[4/5] rounded-sm overflow-hidden border border-hairline bg-white group"
              >
                <Image
                  src="/images/og/offer-post-1.jpg"
                  alt="Equitia Offer — Buy Any 2 Products Get 15% Off"
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <Link
                href="/shop"
                className="relative aspect-[4/5] rounded-sm overflow-hidden border border-hairline bg-white group"
              >
                <Image
                  src="/images/og/offer-post-combo.jpg"
                  alt="Equitia Combo Offer — Complete Brightening Skin Routine in 3 Steps"
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
