"use client";

import { FlaskConical, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { BRAND } from "@/data/brand";
import { StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-hairline">
          {BRAND.trustBenefits.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] || Sparkles;
            return (
              <StaggerItem
                key={benefit.id}
                className="flex items-start gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-9 h-9 rounded-full bg-sage/80 border border-hairline flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-olive stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {benefit.title}
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed mt-1">
                    {benefit.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
