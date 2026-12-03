import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/data/brand";
import ContactFormClient from "@/components/contact/ContactFormClient";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Equitia customer care via email (care@equitia.in), phone (+91 9371025536), or visit Aarroham Ventures in Kolhapur.",
};

export default function ContactPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="relative h-36 sm:h-52 border-b border-hairline overflow-hidden bg-white">
        <Image
          src="/images/og/page-banner.jpg"
          alt="Equitia clinical skincare studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/15" />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-2">
            Client Enquiry
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-ink tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-base text-ink-secondary leading-relaxed">
            Have a question about our formulas or an existing order? We&apos;d
            love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-hairline rounded-sm p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-olive" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Contact No.
                </p>
                <a
                  href="tel:+919371025536"
                  className="text-base font-medium text-ink hover:text-olive mt-1 block"
                >
                  {BRAND.contact.phone}
                </a>
              </div>
            </div>

            <div className="bg-white border border-hairline rounded-sm p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-olive" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Client Enquiry
                </p>
                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="text-base font-medium text-ink hover:text-olive mt-1 block"
                >
                  {BRAND.contact.email}
                </a>
              </div>
            </div>

            <div className="bg-white border border-hairline rounded-sm p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-olive" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
                  Location
                </p>
                <p className="text-sm sm:text-base text-ink leading-relaxed mt-1">
                  {BRAND.contact.address}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </div>
    </div>
  );
}
