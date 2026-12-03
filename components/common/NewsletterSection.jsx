"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, Info } from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";
import { BRAND } from "@/data/brand";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // { type: 'error' | 'info', message: string }

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!value) {
      setStatus({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    if (!isValidEmail) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address (for example, name@example.com).",
      });
      return;
    }

    // Honest state: no live newsletter backend is wired yet
    setStatus({
      type: "info",
      message: `Thank you for your interest (${value}). Automated newsletter signup requires connecting Equitia's FluentCRM / WordPress mailing endpoint. Meanwhile, you can write directly to ${BRAND.contact.email}.`,
    });
  };

  return (
    <section id="newsletter" className="bg-white border-t border-hairline py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <RevealSection>
          <p className="text-xs uppercase tracking-[0.2em] text-olive font-medium mb-3">
            Stay Informed
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink tracking-tight">
            Good Skin Days Start Here.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-ink-secondary max-w-xl mx-auto leading-relaxed">
            Receive thoughtful formulation notes, routine guidance, and new
            Equitia product updates when our mailing service is connected.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status) setStatus(null);
              }}
              placeholder="Enter your email address"
              className="flex-1 h-12 px-4 bg-ivory border border-hairline rounded-sm text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-olive transition-colors"
            />
            <button
              type="submit"
              className="h-12 px-6 bg-olive text-ivory text-sm font-medium rounded-sm hover:bg-olive-hover transition-colors inline-flex items-center justify-center gap-2 shrink-0"
            >
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {status && (
            <div
              role="status"
              className={`mt-4 max-w-lg mx-auto p-3.5 rounded-sm border text-xs text-left flex items-start gap-2.5 ${
                status.type === "error"
                  ? "bg-red-50/70 border-red-200 text-red-900"
                  : "bg-sage/60 border-hairline text-ink"
              }`}
            >
              {status.type === "error" ? (
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" />
              )}
              <p className="leading-relaxed">{status.message}</p>
            </div>
          )}
        </RevealSection>
      </div>
    </section>
  );
}
