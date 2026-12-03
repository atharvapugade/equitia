"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export default function BrandStorySection() {
  return (
    <section className="bg-beige border-b border-hairline py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <RevealSection className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden border border-hairline bg-white">
              <Image
                src="/images/og/about-purpose.png"
                alt="Equitia formulation scientist testing balanced everyday skincare"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium">
              {BRAND.story.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium text-ink leading-[1.12] tracking-tight">
              {BRAND.story.headline}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {BRAND.story.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BRAND.story.founders.map((founder) => (
                <div
                  key={founder.name}
                  className="p-3.5 bg-white border border-hairline rounded-sm flex items-center gap-3.5"
                >
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border border-hairline bg-beige shrink-0">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-xl font-medium text-ink leading-tight">
                      {founder.name}
                    </p>
                    <p className="text-xs text-olive font-medium mt-0.5">
                      {founder.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
