"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";

/* Custom hook: Butterfly Pea mouse-X color shift */
function usePHShiftColor() {
  const mouseX = useMotionValue(0.5);
  const bgColor = useTransform(mouseX, [0, 1], ["#1e3a8a", "#7e22ce"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const x = e.clientX / window.innerWidth;
    mouseX.set(x);
  };

  return { bgColor, handleMouseMove };
}

export default function Footer() {
  const { bgColor, handleMouseMove } = usePHShiftColor();

  return (
    <footer 
      className="relative h-32 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic background that shifts with cursor */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: bgColor }}
      />
      
      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/80 text-sm tracking-wider uppercase mb-2">
            Blue Butterfly Pea
          </p>
          <p className="text-white/60 text-xs">
            Move cursor to shift pH →
          </p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="w-3 h-3 rounded-full bg-blue-800" />
            <span className="text-white/40 text-xs">Deep Blue</span>
            <div className="w-3 h-3 rounded-full bg-purple-700" />
            <span className="text-white/40 text-xs">Purple</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
