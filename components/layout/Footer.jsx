import Link from "next/link";
import { BRAND } from "@/data/brand";
import { SKIN_CONCERNS } from "@/data/ingredients";
import EquitiaLogo from "@/components/common/EquitiaLogo";

export default function Footer() {
  return (
    <footer className="bg-beige border-t border-hairline text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Equitia Home">
              <EquitiaLogo className="w-[152px] h-11" />
            </Link>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
              {BRAND.tagline}. Thoughtful, science-backed formulations designed to
              support everyday skin health without harshness or unnecessary
              complexity.
            </p>
            <div className="text-xs text-ink-secondary space-y-1 pt-1">
              <p>
                <span className="font-medium text-ink">Customer Care:</span>{" "}
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="hover:text-olive underline underline-offset-4"
                >
                  {BRAND.contact.email}
                </a>
              </p>
              <p>
                <span className="font-medium text-ink">Phone:</span>{" "}
                <a
                  href="tel:+919371025536"
                  className="hover:text-olive underline underline-offset-4"
                >
                  {BRAND.contact.phone}
                </a>
              </p>
              <p className="leading-relaxed">{BRAND.contact.address}</p>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/shop" className="hover:text-olive transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=cleansers"
                  className="hover:text-olive transition-colors"
                >
                  Face Cleansers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=serums"
                  className="hover:text-olive transition-colors"
                >
                  Face Serums
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=moisturizers"
                  className="hover:text-olive transition-colors"
                >
                  Moisturizers &amp; Creams
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=hair-care"
                  className="hover:text-olive transition-colors"
                >
                  Hair Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Skin Concerns */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Skin Concerns
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              {SKIN_CONCERNS.map((concern) => (
                <li key={concern.slug}>
                  <Link
                    href={`/shop?concern=${concern.slug}`}
                    className="hover:text-olive transition-colors"
                  >
                    {concern.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Policies */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Brand &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/about" className="hover:text-olive transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/ingredients"
                  className="hover:text-olive transition-colors"
                >
                  Ingredients
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-olive transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-olive transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/return-refund"
                  className="hover:text-olive transition-colors"
                >
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/return-refund#order-cancellation"
                  className="hover:text-olive transition-colors"
                >
                  Order Policy &amp; Suitability
                </Link>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/#newsletter"
                className="inline-flex items-center text-xs font-medium text-olive hover:underline underline-offset-4"
              >
                Subscribe to updates →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-secondary">
          <p>
            © {new Date().getFullYear()} Equitia (Aarroham Ventures). All rights
            reserved.
          </p>
          <p>
            Official catalog &amp; pricing sourced from{" "}
            <a
              href="https://equitia.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-olive underline underline-offset-4"
            >
              equitia.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
