"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { SKIN_CONCERNS } from "@/data/ingredients";
import ProductCard from "@/components/product/ProductCard";

export default function ShopCatalogClient({
  initialCategory = "all",
  initialConcern = "all",
}) {
  const router = useRouter();

  const [category, setCategory] = useState(initialCategory);
  const [concern, setConcern] = useState(initialConcern);
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");

  const syncUrl = (nextCat, nextConcern) => {
    setCategory(nextCat);
    setConcern(nextConcern);
    const params = new URLSearchParams();
    if (nextCat && nextCat !== "all") params.set("category", nextCat);
    if (nextConcern && nextConcern !== "all") params.set("concern", nextConcern);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const clearFilters = () => {
    setCategory("all");
    setConcern("all");
    setSort("featured");
    setQuery("");
    router.replace("/shop", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (concern !== "all" && !p.concerns.includes(concern)) return false;
      if (q) {
        const hay = `${p.name} ${p.clinicalEquation} ${p.shortDescription} ${p.fullIngredients} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, concern, sort, query]);

  const hasActiveFilters =
    category !== "all" || concern !== "all" || query.trim() !== "" || sort !== "featured";

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-hairline rounded-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by product or active ingredient..."
              aria-label="Filter products"
              className="w-full h-10 pl-10 pr-4 bg-ivory border border-hairline rounded-sm text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-olive"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-ink-secondary">
              Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
              of {PRODUCTS.length} products
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-ink-muted" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="h-10 px-3 bg-ivory border border-hairline rounded-sm text-xs sm:text-sm text-ink focus:outline-none focus:border-olive"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="space-y-2.5 pt-3 border-t border-hairline">
          <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => syncUrl("all", concern)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                category === "all"
                  ? "bg-olive text-ivory border-olive"
                  : "bg-ivory text-ink border-hairline hover:border-olive/50"
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => syncUrl(cat.slug, concern)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                  category === cat.slug
                    ? "bg-olive text-ivory border-olive"
                    : "bg-ivory text-ink border-hairline hover:border-olive/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skin Concern Pills */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              Skin Concern
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-olive hover:underline underline-offset-4"
              >
                <X className="w-3.5 h-3.5" />
                Reset all
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => syncUrl(category, "all")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                concern === "all"
                  ? "bg-ink text-ivory border-ink"
                  : "bg-ivory text-ink-secondary border-hairline hover:border-ink/40"
              }`}
            >
              All Concerns
            </button>
            {SKIN_CONCERNS.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => syncUrl(category, c.slug)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                  concern === c.slug
                    ? "bg-ink text-ivory border-ink"
                    : "bg-ivory text-ink-secondary border-hairline hover:border-ink/40"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-hairline rounded-sm p-12 text-center space-y-4">
          <p className="font-serif text-2xl text-ink">
            No products matched your selected filters
          </p>
          <p className="text-sm text-ink-secondary max-w-md mx-auto">
            Try clearing one of your active filters or explore our full range of
            cleansers, serums, creams, and hair care.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-5 py-2.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
