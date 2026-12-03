"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export default function CategorySection() {
  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
              Curated Essentials
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-olive hover:underline underline-offset-4"
          >
            Browse full catalog →
          </Link>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter(
              (p) => p.categorySlug === category.slug
            ).length;
            return (
              <StaggerItem key={category.slug}>
                <Link
                  href={`/shop?category=${category.slug}`}
                  className="group block bg-white border border-hairline rounded-sm overflow-hidden transition-colors hover:border-olive/50"
                >
                  <div
                    className={`relative aspect-[10/11] overflow-hidden border-b border-hairline/70 ${
                      category.isStudioBottle ? "bg-[#DFDFDF]" : "bg-beige"
                    }`}
                  >
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`transition-transform duration-700 ease-out group-hover:scale-105 ${
                        category.isStudioBottle
                          ? "object-contain p-3"
                          : "object-cover"
                      }`}
                    />
                  </div>
                  <div className="p-3.5 sm:p-5 flex flex-col justify-between min-h-[108px] sm:min-h-[126px]">
                    <div>
                      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                        <h3 className="font-serif text-lg sm:text-2xl font-medium text-ink group-hover:text-olive transition-colors leading-tight">
                          {category.name}
                        </h3>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-ink-muted group-hover:text-olive group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                      </div>
                      <p className="hidden sm:block text-xs text-ink-secondary leading-relaxed mt-1.5">
                        {category.description}
                      </p>
                    </div>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink-muted mt-2 sm:mt-3">
                      {count} {count === 1 ? "Product" : "Products"}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
