import Link from "next/link";
import {
  ORDER_CANCELLATION_POLICY,
  PRODUCT_SUITABILITY_DISCLAIMER,
  RETURN_REFUND_POLICY,
} from "@/data/policies";

export const metadata = {
  title: "Return, Refund & Order Policy",
  description:
    "Read Equitia's official Return & Refund Policy, Order Cancellation Policy, and Product Suitability Disclaimer.",
};

function PolicyBlock({ id, policy }) {
  return (
    <section
      id={id}
      className="bg-white border border-hairline rounded-sm p-6 sm:p-10 space-y-6 scroll-mt-24"
    >
      <div className="pb-4 border-b border-hairline">
        <h2 className="font-serif text-3xl font-medium text-ink">
          {policy.title}
        </h2>
        <p className="text-sm text-ink-secondary mt-1">{policy.subtitle}</p>
      </div>

      <div className="space-y-6">
        {policy.sections.map((sec) => (
          <div key={sec.heading} className="space-y-2">
            <h3 className="text-base font-semibold text-ink">{sec.heading}</h3>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {sec.body}
            </p>
            {sec.bullets && (
              <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base text-ink-secondary pt-1">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ReturnRefundPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Store Policies
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            Return, Order &amp; Suitability Policies
          </h1>
          <p className="mt-3 text-base text-ink-secondary">
            Official policies preserved from Equitia (equitia.in).
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
            <a
              href="#return-refund"
              className="px-3.5 py-1.5 bg-white border border-hairline rounded-sm text-ink hover:border-olive transition-colors"
            >
              Return &amp; Refund Policy
            </a>
            <a
              href="#order-cancellation"
              className="px-3.5 py-1.5 bg-white border border-hairline rounded-sm text-ink hover:border-olive transition-colors"
            >
              Order Cancellation Policy
            </a>
            <a
              href="#product-suitability"
              className="px-3.5 py-1.5 bg-white border border-hairline rounded-sm text-ink hover:border-olive transition-colors"
            >
              Product Suitability Disclaimer
            </a>
          </div>
        </div>

        <PolicyBlock id="return-refund" policy={RETURN_REFUND_POLICY} />
        <PolicyBlock id="order-cancellation" policy={ORDER_CANCELLATION_POLICY} />
        <PolicyBlock
          id="product-suitability"
          policy={PRODUCT_SUITABILITY_DISCLAIMER}
        />

        <div className="text-xs text-ink-secondary flex flex-wrap gap-4">
          <Link href="/contact" className="text-olive hover:underline underline-offset-4">
            Contact Customer Care →
          </Link>
          <Link href="/privacy-policy" className="text-olive hover:underline underline-offset-4">
            Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );
}
