"use client";

import { motion } from "framer-motion";
import { FlaskConical, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { BRAND } from "@/data/brand";
import { EASE_LUXURY } from "@/components/motion/MotionPrimitives";

const ICON_MAP = {
  FlaskConical,
  Sun,
  ShieldCheck,
  Sparkles,
};

export default function TrustStrip() {
  return (
    <section
      aria-label="Equitia Formulation Principles"
      className="bg-white border-b border-hairline"
    >
      <h2 className="sr-only">Equitia Formulation Principles</h2>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_LUXURY }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-5 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-hairline"
        >
          {BRAND.trustBenefits.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] || Sparkles;
            return (
              <div
                key={benefit.id}
                className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-2.5 sm:gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-9 h-9 rounded-full bg-sage/80 border border-hairline flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-olive stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold text-ink leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="hidden sm:block text-xs text-ink-secondary leading-relaxed mt-1">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
