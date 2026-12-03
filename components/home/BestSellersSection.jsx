"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import {
  RevealSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export default function BestSellersSection() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
              Everyday Favorites
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-ink tracking-tight">
              Our Best Sellers
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink-secondary max-w-xl">
              Focused formulations with clear ingredient equations and transparent
              pricing.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-hairline text-sm font-medium text-ink rounded-sm hover:border-olive hover:text-olive transition-colors shrink-0 self-start sm:self-auto"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealSection>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {bestSellers.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
