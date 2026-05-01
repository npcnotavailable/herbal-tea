"use client";

import { motion } from "framer-motion";

const specs = [
  { label: "Origin", value: "Yunnan Province, China" },
  { label: "Elevation", value: "1,800m above sea level" },
  { label: "Harvest", value: "First flush, Spring 2025" },
  { label: "Oxidation", value: "Partial — 40%" },
  { label: "Caffeine", value: "Moderate — 35mg per cup" },
  { label: "Tasting Notes", value: "Honey, Osmanthus, Mineral" },
];

export default function ProductDeepDive() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.3em] uppercase text-brand-accent mb-4"
            >
              Technical Specifications
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="font-display text-4xl md:text-6xl text-brand-cream leading-tight"
            >
              Product
              <br />
              Deep-Dive
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-end"
          >
            <p className="text-brand-cream/50 leading-relaxed">
              Every leaf is selected by master artisans with decades of
              intuition. Our process preserves the living chemistry of the
              plant — delivering not just flavor, but function.
            </p>
          </motion.div>
        </div>

        {/* Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="bg-brand-dark p-8"
            >
              <p className="text-xs tracking-[0.2em] uppercase text-brand-muted mb-2">
                {spec.label}
              </p>
              <p className="text-lg text-brand-cream">{spec.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 aspect-[21/9] bg-gradient-to-br from-brand-accent/10 to-brand-dark border border-white/5 rounded-sm flex items-center justify-center"
        >
          <p className="text-brand-cream/20 text-sm tracking-wide">
            Product Visual — 3D / High-Res Imagery Placeholder
          </p>
        </motion.div>
      </div>
    </section>
  );
}
