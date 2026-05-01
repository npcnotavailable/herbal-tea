"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { altitudeMarkers, herbs } from "@/data/herbs";

gsap.registerPlugin(ScrollTrigger);

export default function AltitudeNavigator() {
  const [activeIndex, setActiveIndex] = useState(0);

  /* Sync: find herb sections via their data-herb-id attributes */
  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    herbs.forEach((herb, i) => {
      const el = document.querySelector(`[data-herb-id="${herb.id}"]`);
      if (!el) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 60%",
        end: "bottom 40%",
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const scrollToAltitude = useCallback((index: number) => {
    const herb = herbs[index];
    if (!herb) return;
    const el = document.querySelector(`[data-herb-id="${herb.id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1">
      {/* Vertical line */}
      <div className="relative w-px h-48 bg-white/5">
        {/* Active progress fill */}
        <motion.div
          className="absolute top-0 left-0 w-full bg-soft-gold/40"
          animate={{ height: `${((activeIndex + 1) / altitudeMarkers.length) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      {/* Altitude markers */}
      <div className="absolute -right-1 top-0 h-full flex flex-col justify-between py-0">
        {altitudeMarkers.map((alt, i) => {
          const isActive = i === activeIndex;
          const isPassed = i < activeIndex;

          return (
            <button
              key={alt.id}
              onClick={() => scrollToAltitude(i)}
              className="group relative flex items-center justify-end gap-3 py-1 cursor-pointer"
              aria-label={`Navigate to ${alt.label}`}
            >
              {/* Label */}
              <span
                className={`text-[10px] font-mono tracking-wider transition-all duration-500 whitespace-nowrap ${
                  isActive
                    ? "text-soft-gold altitude-active translate-x-0 opacity-100"
                    : isPassed
                    ? "text-soft-gold/40 translate-x-0 opacity-60"
                    : "text-white/20 translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"
                }`}
              >
                {alt.label}
              </span>

              {/* Dot / marker */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  className={`rounded-full transition-colors duration-500 ${
                    isActive
                      ? "bg-soft-gold"
                      : isPassed
                      ? "bg-soft-gold/30"
                      : "bg-white/10 group-hover:bg-white/20"
                  }`}
                  animate={{
                    width: isActive ? 10 : 6,
                    height: isActive ? 10 : 6,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />

                {/* Glow ring on active */}
                {isActive && (
                  <motion.div
                    className="absolute rounded-full border border-soft-gold/30"
                    animate={{
                      width: 20,
                      height: 20,
                      opacity: [0.6, 0.2, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
