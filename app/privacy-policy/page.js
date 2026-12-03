import Link from "next/link";
import { Info } from "lucide-react";
import { PRIVACY_POLICY } from "@/data/policies";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Equitia Privacy Policy and transparent data-handling notice for the Equitia skincare storefront.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory min-h-screen py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Legal &amp; Trust
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            {PRIVACY_POLICY.title}
          </h1>
          <p className="mt-3 text-base text-ink-secondary">
            {PRIVACY_POLICY.subtitle}
          </p>
        </div>

        <div className="p-5 bg-sage/60 border border-hairline rounded-sm flex items-start gap-3 text-xs sm:text-sm text-ink leading-relaxed">
          <Info className="w-4 h-4 text-olive shrink-0 mt-1" />
          <p>{PRIVACY_POLICY.notice}</p>
        </div>

        <div className="bg-white border border-hairline rounded-sm p-6 sm:p-10 space-y-8">
          {PRIVACY_POLICY.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h2 className="font-serif text-2xl font-medium text-ink">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="text-xs text-ink-secondary flex flex-wrap gap-4">
          <Link href="/return-refund" className="text-olive hover:underline underline-offset-4">
            Return &amp; Refund Policy →
          </Link>
          <Link href="/contact" className="text-olive hover:underline underline-offset-4">
            Contact Us →
          </Link>
        </div>
      </div>
    </div>
  );
}
