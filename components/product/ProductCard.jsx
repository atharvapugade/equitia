"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Eye, ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";

export default function ProductCard({ product }) {
  const { addItem, openQuickView } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1, { openDrawer: true });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="group h-full flex flex-col bg-white border border-hairline rounded-sm overflow-hidden transition-all duration-300 hover:border-olive/45 hover:shadow-[0_10px_30px_rgba(27,30,27,0.05)]">
      {/* Studio Product Image Frame (uncropped 10:11 matching Equitia bottle photos) */}
      <div className="relative aspect-[10/11] bg-[#DFDFDF] overflow-hidden border-b border-hairline/70">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle Quick View Trigger */}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-sm text-ink text-xs font-medium border border-hairline rounded-sm opacity-95 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 hover:bg-olive hover:text-ivory hover:border-olive"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Copy */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
            <span className="truncate">
              {product.category} · {product.size}
            </span>
            {product.rating && product.reviewCount > 0 && (
              <span
                className="inline-flex items-center gap-1 text-ink shrink-0"
                title={`Rated ${product.rating.toFixed(1)} out of 5`}
              >
                <Star className="w-3.5 h-3.5 fill-olive text-olive" />
                <span className="font-medium">{product.rating.toFixed(1)}</span>
                <span className="text-ink-muted">({product.reviewCount})</span>
              </span>
            )}
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-serif text-[23px] leading-snug font-medium text-ink group-hover:text-olive transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-[11px] uppercase tracking-[0.12em] text-olive font-medium line-clamp-1">
            {product.clinicalEquation}
          </p>

          <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Price + Action */}
        <div className="pt-3.5 border-t border-hairline flex items-center justify-between gap-3 mt-auto">
          <div>
            <span className="text-base sm:text-lg font-semibold text-ink">
              {formatINR(product.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 ${
              justAdded
                ? "bg-olive-hover text-ivory"
                : "bg-olive text-ivory hover:bg-olive-hover"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
