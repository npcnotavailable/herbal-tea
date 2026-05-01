"use client";

import { useNavigationStore, type Section } from "@/store/useNavigationStore";
import { useRouter } from "next/navigation";

const sectionRoutes: Record<Section, string> = {
  home: "/",
  product: "/product",
  experience: "/experience",
  about: "/about",
};

export default function VoiceNavigator() {
  const { aiStatus, navigateTo } = useNavigationStore();
  const router = useRouter();

  const handleActivate = () => {
    // Placeholder: In production, this triggers voice input
    // For now, simulate an AI-driven navigation
    navigateTo("product");
    router.push(sectionRoutes["product"]);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Central AI activation zone */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 pointer-events-auto">
        <button
          onClick={handleActivate}
          className="group relative flex items-center justify-center"
          aria-label="Activate AI Navigator"
        >
          {/* Outer ring - pulsing when active */}
          <div
            className={`absolute w-20 h-20 rounded-full border transition-all duration-500 ${
              aiStatus !== "idle"
                ? "border-cyan/60 scale-110 animate-pulse"
                : "border-white/10 scale-100"
            }`}
          />

          {/* Inner core */}
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
              aiStatus !== "idle"
                ? "bg-cyan/20 shadow-lg shadow-cyan/20"
                : "bg-white/5 group-hover:bg-white/10"
            }`}
          >
            {/* Visualizer placeholder - will become waveform/avatar */}
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 3, 2, 1].map((height, i) => (
                <div
                  key={i}
                  className={`w-0.5 rounded-full transition-all duration-300 ${
                    aiStatus !== "idle"
                      ? "bg-cyan"
                      : "bg-sage/40 group-hover:bg-sage/60"
                  }`}
                  style={{
                    height: `${height * 4}px`,
                    animationDelay: `${i * 80}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </button>

        {/* Status label */}
        <p className="mt-3 text-center text-[10px] tracking-[0.2em] uppercase text-brand-cream/30">
          AI Navigator
        </p>
      </div>
    </div>
  );
}
