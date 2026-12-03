"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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

  const activeFilterCount =
    (category !== "all" ? 1 : 0) + (concern !== "all" ? 1 : 0);

  const hasActiveFilters =
    activeFilterCount > 0 || query.trim() !== "" || sort !== "featured";

  const activeCategoryName = CATEGORIES.find((c) => c.slug === category)?.name;
  const activeConcernName = SKIN_CONCERNS.find((c) => c.slug === concern)?.name;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-hairline rounded-sm p-4 sm:p-6 space-y-4 sm:space-y-5">
        {/* Row 1: Search + Mobile 50/50 Filter/Sort Bar + Desktop Meta */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative w-full md:flex-1 md:max-w-md">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search product or active ingredient..."
              aria-label="Filter products"
              className="w-full h-11 pl-10 pr-4 bg-ivory border border-hairline rounded-sm text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-olive"
            />
          </div>

          {/* Mobile 2-Column Aligned Filter Toggle + Sort Select */}
          <div className="grid grid-cols-2 gap-2.5 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className={`h-11 px-3.5 rounded-sm border text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                mobileFiltersOpen || activeFilterCount > 0
                  ? "bg-sage/60 border-olive text-olive"
                  : "bg-ivory border-hairline text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-2 truncate">
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-olive text-ivory text-[10px] leading-none">
                    {activeFilterCount}
                  </span>
                )}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  mobileFiltersOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div className="relative">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="w-full h-11 pl-8 pr-6 bg-ivory border border-hairline rounded-sm text-xs font-medium text-ink focus:outline-none focus:border-olive appearance-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-ink-muted absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Desktop Sort & Count */}
          <div className="hidden md:flex items-center justify-end gap-4">
            <span className="text-xs text-ink-secondary whitespace-nowrap">
              Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
              of {PRODUCTS.length} products
            </span>

            <div className="relative">
              <SlidersHorizontal className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="h-11 pl-9 pr-8 bg-ivory border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive appearance-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ChevronDown className="w-4 h-4 text-ink-muted absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Mobile Status & Active Chips Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline md:hidden text-xs">
          <span className="text-ink-secondary">
            Showing <strong className="text-ink">{filteredProducts.length}</strong>{" "}
            of {PRODUCTS.length} products
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-medium text-olive hover:underline underline-offset-4"
            >
              <X className="w-3.5 h-3.5" />
              Reset all
            </button>
          )}
        </div>

        {(activeCategoryName || activeConcernName) && !mobileFiltersOpen && (
          <div className="flex flex-wrap gap-2 md:hidden">
            {activeCategoryName && (
              <button
                type="button"
                onClick={() => syncUrl("all", concern)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-olive text-ivory text-xs rounded-sm"
              >
                <span>{activeCategoryName}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {activeConcernName && (
              <button
                type="button"
                onClick={() => syncUrl(category, "all")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-ink text-ivory text-xs rounded-sm"
              >
                <span>{activeConcernName}</span>
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {/* Filter Grids: Always visible on md+, collapsible on mobile with clean 2-col grid alignment */}
        <div
          className={`${
            mobileFiltersOpen ? "block" : "hidden"
          } md:block space-y-5 pt-3 md:border-t md:border-hairline`}
        >
          {/* Category Grid / Pills */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted font-medium">
                Category
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="hidden md:inline-flex items-center gap-1 text-xs font-medium text-olive hover:underline underline-offset-4"
                >
                  <X className="w-3.5 h-3.5" />
                  Reset all
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              <button
                type="button"
                onClick={() => syncUrl("all", concern)}
                className={`h-10 sm:h-auto px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors text-center truncate ${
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
                  className={`h-10 sm:h-auto px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors text-center truncate ${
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

          {/* Skin Concern Grid / Pills */}
          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted font-medium">
              Skin Concern
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              <button
                type="button"
                onClick={() => syncUrl(category, "all")}
                className={`h-10 sm:h-auto px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors text-center truncate ${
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
                  className={`h-10 sm:h-auto px-3 sm:px-3.5 py-1.5 text-xs font-medium rounded-sm border transition-colors text-center truncate ${
                    c.slug === "dark-spots-pigmentation" ? "col-span-2 sm:col-span-1" : ""
                  } ${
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
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-hairline rounded-sm p-10 sm:p-12 text-center space-y-4">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
