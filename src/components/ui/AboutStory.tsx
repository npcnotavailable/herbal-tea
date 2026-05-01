"use client";

import { motion } from "framer-motion";

const timeline = [
  { year: "2018", event: "First expedition to Yunnan. The seed of an idea." },
  { year: "2019", event: "Partnership with third-generation tea masters." },
  { year: "2020", event: "Lab established. Chemistry meets craft." },
  { year: "2022", event: "First limited release. 200 units, 12 countries." },
  { year: "2024", event: "AI Navigator prototype. The future of guided experience." },
  { year: "2025", event: "Global launch. The world tastes the difference." },
];

export default function AboutStory() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-brand-accent mb-4">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-brand-cream leading-tight">
            About
          </h1>
        </motion.div>

        {/* Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <p className="text-brand-cream/70 leading-relaxed text-lg">
              We started with a question: What if tea could be more than a
              beverage? What if it could be a portal — to calm, to clarity, to
              a deeper connection with the natural world?
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <p className="text-brand-cream/50 leading-relaxed">
              Herbal Tea was founded at the intersection of ancient botanical
              wisdom and modern science. Every blend is a collaboration between
              master artisans and researchers — preserving tradition while
              pushing the boundaries of what tea can do.
            </p>
          </motion.div>
        </div>

        {/* Vision statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="py-16 border-t border-b border-white/5 mb-24 text-center"
        >
          <p className="font-display text-2xl md:text-4xl text-brand-cream/80 max-w-3xl mx-auto leading-relaxed">
            &ldquo;The future of tea is not mass-produced. It is
            intelligently crafted, personally guided, and deeply
            experienced.&rdquo;
          </p>
        </motion.div>

        {/* Timeline */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xs tracking-[0.3em] uppercase text-brand-accent mb-10"
          >
            Timeline
          </motion.p>

          <div className="space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + 0.1 * i, duration: 0.5 }}
                className="flex items-start gap-8 py-6 border-b border-white/5 last:border-0"
              >
                <span className="text-sm text-brand-accent font-mono w-12 shrink-0">
                  {item.year}
                </span>
                <span className="text-brand-cream/60 leading-relaxed">
                  {item.event}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
