"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FogReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudLeftRef = useRef<SVGGElement>(null);
  const cloudRightRef = useRef<SVGGElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the cloud shapes apart as user scrolls
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
        },
      });

      // Left cloud moves left and fades
      if (cloudLeftRef.current) {
        tl.to(
          cloudLeftRef.current,
          {
            x: -600,
            opacity: 0,
            duration: 1,
          },
          0
        );
      }

      // Right cloud moves right and fades
      if (cloudRightRef.current) {
        tl.to(
          cloudRightRef.current,
          {
            x: 600,
            opacity: 0,
            duration: 1,
          },
          0
        );
      }

      // Mountain image scales up slightly as fog parts
      if (imageRef.current) {
        tl.to(
          imageRef.current,
          {
            scale: 1.05,
            duration: 1,
          },
          0
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen overflow-hidden">
      {/* Dark background that continues from HeroSection */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-midnight" />

      {/* SVG Fog Mask overlay */}
      <svg
        className="absolute inset-0 w-full h-full z-10"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="fog-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" />
          </filter>
        </defs>

        {/* Left cloud mass */}
        <g ref={cloudLeftRef} className="fog-mask" filter="url(#fog-blur)">
          <ellipse cx="350" cy="350" rx="500" ry="320" fill="#0A0F0D" opacity="0.97" />
          <ellipse cx="200" cy="550" rx="400" ry="250" fill="#0A0F0D" opacity="0.95" />
          <ellipse cx="500" cy="200" rx="350" ry="220" fill="#0A0F0D" opacity="0.92" />
          <ellipse cx="100" cy="300" rx="300" ry="200" fill="#0A0F0D" opacity="0.9" />
        </g>

        {/* Right cloud mass */}
        <g ref={cloudRightRef} className="fog-mask" filter="url(#fog-blur)">
          <ellipse cx="1050" cy="300" rx="500" ry="320" fill="#0A0F0D" opacity="0.97" />
          <ellipse cx="1250" cy="550" rx="400" ry="250" fill="#0A0F0D" opacity="0.95" />
          <ellipse cx="900" cy="150" rx="350" ry="220" fill="#0A0F0D" opacity="0.92" />
          <ellipse cx="1350" cy="400" rx="300" ry="200" fill="#0A0F0D" opacity="0.9" />
        </g>
      </svg>

      {/* Centered text revealed as fog parts */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <p className="text-cyan/60 text-xs tracking-[0.4em] uppercase mb-4">
          The Descent Begins
        </p>
        <h2 className="font-display-luxury text-4xl md:text-6xl lg:text-7xl text-sage max-w-3xl leading-tight">
          Where the Mountain
          <br />
          Meets the Mist
        </h2>
        <p className="mt-6 text-brand-cream/30 text-sm max-w-md leading-relaxed">
          Scroll to descend through the cloud layer. Each altitude reveals a
          specimen unseen by those who never climb.
        </p>
      </div>

      {/* Bottom scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-cyan/30" />
      </div>
    </div>
  );
}
