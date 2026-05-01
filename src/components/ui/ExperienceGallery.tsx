"use client";

import { motion } from "framer-motion";

const galleryItems = [
  { title: "The Garden", description: "Where botanicals begin their journey", aspect: "aspect-[3/4]" },
  { title: "The Process", description: "Ancient techniques meet modern precision", aspect: "aspect-square" },
  { title: "The Ritual", description: "A moment of stillness, curated", aspect: "aspect-[4/3]" },
  { title: "The Pour", description: "Color, clarity, and intention", aspect: "aspect-[3/4]" },
  { title: "The Tasting", description: "Every sense engaged", aspect: "aspect-square" },
  { title: "The Atmosphere", description: "Where experience becomes memory", aspect: "aspect-[4/3]" },
];

export default function ExperienceGallery() {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-brand-accent mb-4">
            Immersive Gallery
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-brand-cream">
            Experience
          </h1>
          <p className="mt-6 text-brand-cream/50 max-w-lg leading-relaxed">
            Step inside the world of Herbal Tea. These are not products — they
            are portals. Each image captures the essence of a process that
            transcends the ordinary.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="break-inside-avoid group cursor-pointer"
            >
              <div
                className={`${item.aspect} bg-gradient-to-br from-brand-accent/5 to-brand-dark border border-white/5 rounded-sm overflow-hidden relative`}
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-brand-cream/20 text-xs tracking-[0.2em] uppercase mb-2">
                    {item.title}
                  </p>
                  <div className="w-8 h-px bg-brand-accent/30" />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <p className="font-display text-lg text-brand-cream">
                      {item.title}
                    </p>
                    <p className="text-sm text-brand-cream/60 mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
