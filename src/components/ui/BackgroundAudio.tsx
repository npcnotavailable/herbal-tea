"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackgroundAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.3;

    if (isPlaying) {
      audio.play().catch(() => {
        // Autoplay blocked — user must interact first
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const toggle = () => setIsPlaying((prev) => !prev);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3">
      <audio
        ref={audioRef}
        src="/audio/cfl_turningpages-mountain-reflection-459296.mp3"
        preload="none"
      />

      <button
        onClick={toggle}
        className="group flex items-center gap-3 px-3 py-2 rounded-full bg-forest/80 backdrop-blur-md border border-white/5 hover:border-cyan/20 transition-all duration-300"
        aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      >
        {/* Waveform icon */}
        <div className="flex items-center gap-[3px] h-4">
          {[1, 2, 3, 2, 1].map((height, i) => (
            <motion.div
              key={i}
              className={`w-[2px] rounded-full transition-colors duration-300 ${
                isPlaying ? "bg-cyan" : "bg-white/20 group-hover:bg-white/40"
              }`}
              animate={
                isPlaying
                  ? {
                      height: [height * 3, height * 6, height * 3],
                    }
                  : { height: height * 3 }
              }
              transition={
                isPlaying
                  ? {
                      duration: 0.8 + i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1,
                    }
                  : { duration: 0.3 }
              }
            />
          ))}
        </div>

        {/* Label */}
        <span className="text-[10px] tracking-[0.15em] uppercase text-white/30 group-hover:text-white/50 transition-colors duration-300">
          <AnimatePresence mode="wait">
            <motion.span
              key={isPlaying ? "on" : "off"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              Sound: {isPlaying ? "ON" : "OFF"}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
    </div>
  );
}
