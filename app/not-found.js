import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-ivory min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md text-center space-y-5">
        <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium">
          404 · Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink">
          This page could not be found
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
          The page you are looking for may have moved. Explore our skincare
          collection or return to the homepage.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
          >
            Back to Home
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/shop"
            className="px-6 py-3 bg-white border border-hairline text-ink text-sm font-medium rounded-sm hover:border-olive transition-colors"
          >
            Shop All
          </Link>
        </div>
      </div>
    </div>
  );
}
