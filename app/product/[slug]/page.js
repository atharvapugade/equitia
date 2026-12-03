import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { PRODUCTS, getProductBySlug, getRelatedProducts } from "@/data/products";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import ProductCard from "@/components/product/ProductCard";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} (${product.size})`,
    description: `${product.shortDescription} Priced at ₹${product.price}.00.`,
    openGraph: {
      title: `${product.name} | Equitia Skincare`,
      description: product.shortDescription,
      images: [
        {
          url: product.images[0].src,
          alt: product.images[0].alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: `https://equitia.in${product.images[0].src}`,
    brand: {
      "@type": "Brand",
      name: "Equitia",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      url: `https://equitia.in/product/${product.slug}/`,
    },
    ...(product.rating && product.reviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating.toFixed(1),
            reviewCount: product.reviewCount,
          },
        }
      : {}),
  };

  return (
    <div className="bg-ivory min-h-screen py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-ink-secondary mb-8 overflow-x-auto whitespace-nowrap"
        >
          <Link href="/" className="hover:text-olive transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
          <Link href="/shop" className="hover:text-olive transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
          <Link
            href={`/shop?category=${product.categorySlug}`}
            className="hover:text-olive transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-ink-muted shrink-0" />
          <span className="text-ink font-medium">{product.name}</span>
        </nav>

        <ProductDetailClient product={product} />

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t border-hairline">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
                Complete Your Routine
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
                Pairs Well With
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-olive hover:underline underline-offset-4"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
