import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SKIN_CONCERNS } from "@/data/ingredients";
import { PRODUCTS, formatINR } from "@/data/products";

export const metadata = {
  title: "Skin Concerns — Find Your Equitia Solution",
  description:
    "Explore Equitia skincare solutions tailored for Dry Skin, Oily Skin, Acne-Prone Skin, Dark Spots & Pigmentation, and Wrinkles / Fine Lines.",
};

export default function SkinConcernsPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Discover Your Perfect Skin Match
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            Solution For Every Concern
          </h1>
          <p className="mt-4 text-base text-ink-secondary leading-relaxed">
            Your skin is unique, and your skincare should be too. Explore
            focused, gentle formulations matched to your primary skin concern.
          </p>
        </div>

        <div className="space-y-10">
          {SKIN_CONCERNS.map((concern, index) => {
            const matched = PRODUCTS.filter((p) =>
              p.concerns.includes(concern.slug)
            );
            return (
              <section
                key={concern.slug}
                id={concern.slug}
                className="bg-white border border-hairline rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-4 relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[300px] bg-beige">
                  <Image
                    src={concern.image}
                    alt={concern.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                        0{index + 1}
                      </span>
                      <span className="px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] bg-sage text-olive font-medium rounded-sm">
                        {concern.shortLabel}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                      {concern.name}
                    </h2>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                      {concern.description}
                    </p>
                    <p className="text-xs text-olive bg-ivory border border-hairline rounded-sm p-3.5 max-w-2xl">
                      <strong>Routine Guidance:</strong> {concern.routineTip}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2.5">
                      {matched.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/product/${prod.slug}`}
                          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs bg-ivory border border-hairline rounded-sm hover:border-olive transition-colors"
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

                    <Link
                      href={`/shop?concern=${concern.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-olive hover:underline underline-offset-4 shrink-0"
                    >
                      Filter in Shop
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
