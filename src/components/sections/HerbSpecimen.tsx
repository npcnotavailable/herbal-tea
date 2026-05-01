"use client";

import { useCallback, useState } from "react";
import { herbs } from "@/data/herbs";
import HerbSection from "@/components/sections/HerbSection";

export default function HerbSpecimen() {
  const [activeHerbIndex, setActiveHerbIndex] = useState(0);

  const handleHerbEnter = useCallback((index: number) => {
    setActiveHerbIndex(index);
  }, []);

  return (
    <div className="relative">
      {herbs.map((herb, i) => (
        <HerbSection
          key={herb.id}
          herb={herb}
          index={i}
          onEnter={handleHerbEnter}
        />
      ))}

      {/* Active altitude readout */}
      <div className="sticky bottom-8 left-0 right-0 flex justify-center z-20 pointer-events-none">
        <p className="text-soft-gold/30 text-xs tracking-[0.3em] uppercase font-mono">
          Altitude {herbs[activeHerbIndex].altitude}
        </p>
      </div>
    </div>
  );
}
