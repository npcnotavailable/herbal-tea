"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudLeftRef = useRef<SVGGElement>(null);
  const cloudRightRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the cloud shapes to come in as user scrolls
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,
        },
      });

      // Left cloud moves in from left
      if (cloudLeftRef.current) {
        tl.fromTo(
          cloudLeftRef.current,
          {
            x: -600,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 0.95,
            duration: 0.5,
          },
          0
        ).to(
          cloudLeftRef.current,
          {
            x: -400,
            opacity: 0.3,
            duration: 0.5,
          },
          0.5
        );
      }

      // Right cloud moves in from right
      if (cloudRightRef.current) {
        tl.fromTo(
          cloudRightRef.current,
          {
            x: 600,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 0.95,
            duration: 0.5,
          },
          0
        ).to(
          cloudRightRef.current,
          {
            x: 400,
            opacity: 0.3,
            duration: 0.5,
          },
          0.5
        );
      }

      // Fade out hero text as mist comes in
      const heroText = document.querySelector(".relative.z-10.max-w-4xl");
      if (heroText) {
        tl.to(
          heroText,
          {
            opacity: 0,
            duration: 0.3,
          },
          0.2
        );
      }

      // Fade in fog text as mist clears
      const fogText = document.getElementById("fog-text");
      if (fogText) {
        tl.fromTo(
          fogText,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 0.3,
          },
          0.5
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/nepal.jpg')" }}
      />
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* SVG Fog Mask overlay */}
      <svg
        className="absolute inset-0 w-full h-full z-10"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="hero-fog-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
          </filter>
        </defs>

        {/* Left cloud mass */}
        <g ref={cloudLeftRef} className="fog-mask" filter="url(#hero-fog-blur)">
          <ellipse cx="350" cy="350" rx="450" ry="280" fill="#e8e8ea" opacity="0.85" />
          <ellipse cx="200" cy="500" rx="380" ry="230" fill="#f8f9fa" opacity="0.83" />
          <ellipse cx="500" cy="180" rx="320" ry="200" fill="#ffffff" opacity="0.80" />
        </g>

        {/* Right cloud mass */}
        <g ref={cloudRightRef} className="fog-mask" filter="url(#hero-fog-blur)">
          <ellipse cx="1050" cy="300" rx="450" ry="280" fill="#e8e8ea" opacity="0.85" />
          <ellipse cx="1250" cy="480" rx="380" ry="230" fill="#f8f9fa" opacity="0.83" />
          <ellipse cx="900" cy="150" rx="320" ry="200" fill="#ffffff" opacity="0.80" />
        </g>
      </svg>

      {/* Hero text - visible at start */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-soft-gold/70 mb-6"
        >
          Mountain Exclusivity
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display-luxury text-5xl md:text-7xl lg:text-8xl leading-tight text-platinum"
        >
          The Art of
          <br />
          <span className="text-soft-gold">Altitude</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 text-lg text-platinum/40 max-w-xl mx-auto leading-relaxed"
        >
          A descent through rare botanicals, ancient traditions, and
          modern alchemy. Every cup tells a story from the peaks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12 flex items-center gap-6 justify-center"
        >
          <a
            href="/product"
            className="px-8 py-3 text-sm tracking-luxury border border-soft-gold/50 text-soft-gold hover:bg-soft-gold hover:text-midnight transition-all duration-300"
          >
            Explore Product
          </a>
          <a
            href="/experience"
            className="px-8 py-3 text-sm tracking-luxury text-platinum/50 hover:text-platinum transition-colors duration-300"
          >
            Experience →
          </a>
        </motion.div>
      </div>

      {/* Fog reveal text - appears as mist clears */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 opacity-0" id="fog-text">
        <p className="text-cyan/60 text-xs tracking-[0.4em] uppercase mb-4">
          The Descent Begins
        </p>
        <h2 className="font-display-luxury text-4xl md:text-6xl lg:text-7xl text-sage max-w-3xl leading-tight">
          Where the Mountain
          <br />
          Meets the Mist
        </h2>
        <p className="mt-6 text-platinum/30 text-sm max-w-md leading-relaxed">
          Scroll to descend through the cloud layer. Each altitude reveals a
          specimen unseen by those who never climb.
        </p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-soft-gold/20" />
      </motion.div>
    </section>
  );
}
