import ShopCatalogClient from "@/components/shop/ShopCatalogClient";

export const metadata = {
  title: "Shop All Skincare & Hair Care",
  description:
    "Explore Equitia's complete range of pH-balanced anti-acne cleansers, brightening serums, daily benefit cream, and instant gray hair touch-up care.",
};

export default async function ShopPage({ searchParams }) {
  const resolved = await searchParams;
  const initialCategory = resolved?.category || "all";
  const initialConcern = resolved?.concern || "all";

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Equitia Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            Thoughtful Formulations for Everyday Skin
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
            Filter by category or skin concern to build a simple, effective
            routine. Enjoy 5% off any 1 product or 15% off any 2 or more
            products automatically in your bag.
          </p>
        </div>

        <ShopCatalogClient
          key={`${initialCategory}:${initialConcern}`}
          initialCategory={initialCategory}
          initialConcern={initialConcern}
        />
      </div>
    </div>
  );
}
