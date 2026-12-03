import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCTS, formatINR } from "@/data/products";

export const metadata = {
  title: "Ingredients — The Core Equation",
  description:
    "Understand the active ingredients behind Equitia formulas: Salicylic Acid, Kojic Acid, Arbutin, Niacinamide, and Vitamin C.",
};

export default function IngredientsPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Ingredient Transparency
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            The Core Equation
          </h1>
          <p className="mt-4 text-base text-ink-secondary leading-relaxed">
            Every Equitia product pairs purposeful clinical actives in balanced,
            skin-respectful bases. Explore how our five core ingredients work
            across our line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INGREDIENTS.map((ing) => {
            const linkedProducts = PRODUCTS.filter((p) =>
              ing.productSlugs.includes(p.slug)
            );
            return (
              <article
                key={ing.slug}
                id={ing.slug}
                className="bg-white border border-hairline rounded-sm overflow-hidden flex flex-col"
              >
                <div
                  className={`relative aspect-[16/10] ${
                    ing.contain ? "bg-white" : "bg-beige"
                  }`}
                >
                  <Image
                    src={ing.image}
                    alt={`${ing.name} formulation visual`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={
                      ing.contain ? "object-contain p-6" : "object-cover"
                    }
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 bg-sage text-olive font-medium rounded-sm uppercase tracking-[0.12em]">
                        {ing.role}
                      </span>
                      <span className="text-ink-secondary">{ing.subtitle}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-medium text-ink">
                      {ing.name}
                    </h2>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {ing.summary}
                    </p>
                    <div className="p-4 bg-ivory border border-hairline rounded-sm">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-1">
                        How Equitia Uses It
                      </p>
                      <p className="text-sm text-ink leading-relaxed">
                        {ing.howEquitiaUsesIt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      Featured In
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {linkedProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/product/${prod.slug}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs bg-ivory border border-hairline rounded-sm hover:border-olive transition-colors"
                        >
                          <span className="font-medium text-ink">
                            {prod.name}
                          </span>
                          <span className="text-olive">
                            {formatINR(prod.price)}
                          </span>
                          <ArrowRight className="w-3 h-3 text-ink-muted" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
