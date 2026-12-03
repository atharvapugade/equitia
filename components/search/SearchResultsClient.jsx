"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { INGREDIENTS } from "@/data/ingredients";
import ProductCard from "@/components/product/ProductCard";

export default function SearchResultsClient({ initialQuery = "" }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.category} ${p.clinicalEquation} ${p.shortDescription} ${p.fullIngredients}`.toLowerCase();
      return hay.includes(trimmed);
    });
  }, [trimmed]);

  const matchingIngredients = useMemo(() => {
    if (!trimmed) return [];
    return INGREDIENTS.filter((ing) =>
      `${ing.name} ${ing.role} ${ing.summary}`.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.replace(q ? `/search?q=${encodeURIComponent(q)}` : "/search", {
      scroll: false,
    });
  };

  return (
    <div className="space-y-10">
      <form onSubmit={handleSubmit} className="max-w-2xl flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product, concern, or ingredient (e.g. Salicylic, Kojic, Serum)..."
            aria-label="Search Equitia catalog"
            className="w-full h-12 pl-11 pr-10 bg-white border border-hairline rounded-sm text-sm text-ink focus:outline-none focus:border-olive"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                router.replace("/search", { scroll: false });
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="h-12 px-6 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
        >
          Search
        </button>
      </form>

      {/* Quick Suggestions */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-ink-muted">Popular searches:</span>
        {["Salicylic", "Brightening", "Kojic", "Cream", "Gray Hair"].map(
          (term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                router.replace(`/search?q=${encodeURIComponent(term)}`, {
                  scroll: false,
                });
              }}
              className="px-3 py-1 bg-white border border-hairline rounded-sm text-ink-secondary hover:border-olive hover:text-olive transition-colors"
            >
              {term}
            </button>
          )
        )}
      </div>

      {/* Matching Ingredients */}
      {matchingIngredients.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-xs uppercase tracking-[0.16em] text-ink-muted font-semibold">
            Related Ingredients
          </h2>
          <div className="flex flex-wrap gap-3">
            {matchingIngredients.map((ing) => (
              <Link
                key={ing.slug}
                href={`/ingredients#${ing.slug}`}
                className="px-4 py-2.5 bg-white border border-hairline rounded-sm text-sm text-ink hover:border-olive transition-colors"
              >
                <span className="font-medium">{ing.name}</span>
                <span className="text-xs text-ink-secondary ml-2">
                  · {ing.role}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Matching Products */}
      <div className="space-y-5">
        <p className="text-sm text-ink-secondary">
          {trimmed ? (
            <>
              Showing <strong className="text-ink">{matchingProducts.length}</strong>{" "}
              {matchingProducts.length === 1 ? "result" : "results"} for &ldquo;
              {query.trim()}&rdquo;
            </>
          ) : (
            <>
              Showing all <strong className="text-ink">{PRODUCTS.length}</strong>{" "}
              Equitia products
            </>
          )}
        </p>

        {matchingProducts.length === 0 ? (
          <div className="bg-white border border-hairline rounded-sm p-12 text-center space-y-4">
            <p className="font-serif text-2xl text-ink">
              No matching products found
            </p>
            <p className="text-sm text-ink-secondary">
              Try searching for &ldquo;Acne&rdquo;, &ldquo;Serum&rdquo;,
              &ldquo;Vitamin C&rdquo;, or browse our full collection.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-3 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
            >
              Explore All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
