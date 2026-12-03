import SearchResultsClient from "@/components/search/SearchResultsClient";

export const metadata = {
  title: "Search Products & Ingredients",
  description:
    "Search Equitia skincare and hair care products by name, skin concern, or active ingredient.",
};

export default async function SearchPage({ searchParams }) {
  const resolved = await searchParams;
  const initialQuery = resolved?.q || "";

  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Catalog Search
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            Search Equitia
          </h1>
        </div>

        <SearchResultsClient key={initialQuery} initialQuery={initialQuery} />
      </div>
    </div>
  );
}
