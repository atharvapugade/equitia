import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/brand";

export const metadata = {
  title: "About Equitia — Our Story & Founders",
  description:
    "Discover the story behind Equitia Skincare, founded by Sahil Momin and Dr. Shakil Momin to create balanced, gentle, science-backed care for everyday skin.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Studio Banner */}
      <section className="relative h-52 sm:h-64 lg:h-72 border-b border-hairline overflow-hidden bg-white">
        <Image
          src="/images/og/page-banner.jpg"
          alt="Equitia clinical skincare laboratory shelves"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/20" />
      </section>

      {/* Hero Story */}
      <section className="border-b border-hairline py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium">
              Our Story
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink leading-[1.1] tracking-tight">
              {BRAND.story.headline}
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              {BRAND.story.summary}
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
              >
                Explore Formulations
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden border border-hairline bg-white">
              <Image
                src="/images/og/about-purpose.png"
                alt="Equitia formulation scientist working with pipettes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-14 sm:py-20 bg-white border-b border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
              Leadership &amp; Craft
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink">
              Our Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BRAND.story.founders.map((founder) => (
              <article
                key={founder.name}
                className="bg-ivory border border-hairline rounded-sm overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="relative w-full sm:w-48 aspect-[4/3] sm:aspect-auto sm:min-h-[260px] bg-beige shrink-0">
                  <Image
                    src={founder.image}
                    alt={`${founder.name}, ${founder.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 220px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                      {founder.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-olive font-medium mt-1">
                      {founder.role}
                    </p>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="py-14 sm:py-20 bg-beige">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium">
            Our Purpose
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink leading-snug">
            &ldquo;What you put on your skin should support it, never compromise
            it.&rdquo;
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary max-w-2xl mx-auto leading-relaxed">
            Operated by Aarroham Ventures in Kolhapur, Maharashtra, Equitia
            focuses on gentle, straightforward everyday routines built around
            honest active ingredients.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/ingredients"
              className="px-6 py-3 bg-white border border-hairline text-sm font-medium text-ink rounded-sm hover:border-olive transition-colors"
            >
              Read Ingredient Notes
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors"
            >
              Contact Equitia
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
