"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Herb } from "@/data/herbs";

gsap.registerPlugin(ScrollTrigger);

/* ── Custom hook: Butterfly Pea mouse-X color shift ── */
function usePHShiftColor(enabled: boolean) {
  const mouseX = useMotionValue(0.5);
  const bgColor = useTransform(mouseX, [0, 1], ["#1e3a8a", "#7e22ce"]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!enabled) return;
      const x = e.clientX / window.innerWidth;
      mouseX.set(x);
    },
    [enabled, mouseX]
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [enabled, handleMouseMove]);

  return bgColor;
}

/* ── HerbSection Component ── */
interface HerbSectionProps {
  herb: Herb;
  index: number;
  onEnter: (index: number) => void;
}

export default function HerbSection({ herb, index, onEnter }: HerbSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  /* Sunpati blur state */
  const [blurAmount, setBlurAmount] = useState(herb.id === "sunpati" ? 12 : 0);

  /* Butterfly Pea pH shift */
  const phBgColor = usePHShiftColor(herb.id === "butterfly-pea");

  /* Parallax mouse tilt for herb image */
  const cardMouseX = useMotionValue(0);
  const cardMouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(cardMouseY, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(cardMouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 300, damping: 30 });

  /* ScrollTrigger: detect when section enters view */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => onEnter(index),
      onEnterBack: () => onEnter(index),
    });

    return () => trigger.kill();
  }, [index, onEnter]);

  /* Sunpati: high-blur that clears as user stays in section */
  useEffect(() => {
    if (herb.id !== "sunpati") return;

    const section = sectionRef.current;
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top center",
      end: "center center",
      scrub: true,
      onUpdate: (self) => {
        // Blur goes from 12 → 0 as progress goes 0 → 1
        const blur = Math.max(0, 12 - self.progress * 12);
        setBlurAmount(blur);
      },
    });

    return () => trigger.kill();
  }, [herb.id]);

  /* GSAP: fade-in text on scroll */
  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    const ctx = gsap.context(() => {
      gsap.from(text, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: text,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, []);

  /* Mouse move handler for parallax tilt */
  const handleCardMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardMouseX.set(x);
    cardMouseY.set(y);
  };

  const handleCardMouseLeave = () => {
    cardMouseX.set(0);
    cardMouseY.set(0);
  };

  /* Discovery aura glow color from herb data */
  const glowColor = herb.colorScheme.glow;

  return (
    <section
      ref={sectionRef}
      data-herb-id={herb.id}
      className="relative"
      style={{ minHeight: "120vh" }}
    >
      {/* Section background with herb color scheme */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${herb.colorScheme.bg} transition-all duration-700`}
      />

      {/* Sunpati blur overlay — clears as user scrolls into section */}
      {herb.id === "sunpati" && (
        <div
          className="absolute inset-0 pointer-events-none transition-[filter] duration-300"
          style={{
            backdropFilter: `blur(${blurAmount}px)`,
            WebkitBackdropFilter: `blur(${blurAmount}px)`,
            backgroundColor: `rgba(10, 15, 13, ${Math.min(blurAmount * 0.04, 0.5)})`,
          }}
        />
      )}

      {/* Content: sticky image + scrolling text */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 min-h-[120vh] items-start">
        {/* Left: Sticky herb image */}
        <div className="lg:sticky lg:top-32 flex items-center justify-center h-[70vh] lg:h-auto">
          <motion.div
            ref={imageRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ rotateX, rotateY, perspective: 800 }}
            className="relative flex flex-col items-center"
          >
            {/* Discovery Aura */}
            <div
              className="absolute w-64 h-64 rounded-full aura-pulse"
              style={{
                background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
              }}
            />

            {/* Herb image */}
            <div
              className="relative w-64 h-64 rounded-full border border-white/10 overflow-hidden bg-forest/20"
            >
              <img
                src={herb.image}
                alt={herb.name}
                className="w-full h-full object-cover"
              />
              {/* Overlay with altitude */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 flex items-end justify-center pb-4">
                <p className="text-soft-gold/30 text-[10px] tracking-[0.3em] uppercase">
                  {herb.altitude}
                </p>
              </div>
            </div>

            {/* Herb name under image */}
            <h3
              className="font-display-luxury text-2xl md:text-3xl mt-6 tracking-luxury text-platinum"
            >
              {herb.name}
            </h3>
            <p className="text-soft-gold/30 text-xs tracking-[0.3em] uppercase font-mono">
              {herb.scientificName}
            </p>
          </motion.div>
        </div>

        {/* Right: Scrolling text — History & Benefits */}
        <div ref={textRef} className="flex flex-col justify-center py-20 lg:py-32 px-6 lg:px-0">
          {/* Altitude badge */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-px bg-soft-gold/30 mb-4" />
            <span className="text-soft-gold/50 text-[10px] tracking-[0.3em] uppercase font-mono">
              {herb.altitude}
            </span>
          </div>

          {/* Palette label */}
          <p className="text-platinum/20 text-[10px] tracking-[0.2em] uppercase mb-6">
            {herb.colorScheme.name}
          </p>

          {/* History */}
          <p className="text-platinum/60 text-base md:text-lg leading-relaxed max-w-lg">
            {herb.history}
          </p>

          {/* Benefits */}
          <div className="mt-10 flex flex-wrap gap-3">
            {herb.benefits.map((benefit) => (
              <span
                key={benefit}
                className="px-4 py-1.5 text-[11px] tracking-[0.15em] uppercase border border-platinum/10 text-platinum/40 rounded-full"
              >
                {benefit}
              </span>
            ))}
          </div>

          {/* Butterfly Pea pH indicator */}
          {herb.id === "butterfly-pea" && (
            <div className="mt-8 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-blue-800" />
              <span className="text-platinum/20 text-[10px] tracking-[0.2em] uppercase">
                Move cursor to shift pH →
              </span>
              <div className="w-3 h-3 rounded-full bg-purple-700" />
            </div>
          )}

          {/* Spacer to ensure section reaches 120vh */}
          <div className="h-40" />
        </div>
      </div>
    </section>
  );
}
