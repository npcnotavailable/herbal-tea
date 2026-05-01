"use client";

import { useNavigationStore, type AIStatus } from "@/store/useNavigationStore";

const statusLabels: Record<AIStatus, string> = {
  idle: "Standby",
  listening: "Listening...",
  processing: "Processing...",
  speaking: "Speaking...",
};

const statusColors: Record<AIStatus, string> = {
  idle: "bg-white/20",
  listening: "bg-soft-gold",
  processing: "bg-soft-gold",
  speaking: "bg-blue-400",
};

export default function AIOverlay() {
  const { aiStatus, isAITransitioning } = useNavigationStore();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2 rounded-full bg-midnight/80 backdrop-blur-md border border-white/10">
      <div
        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
          statusColors[aiStatus]
        } ${aiStatus !== "idle" ? "animate-pulse" : ""}`}
      />
      <span className="text-xs tracking-wide text-platinum/70">
        {isAITransitioning ? "Navigating..." : statusLabels[aiStatus]}
      </span>
    </div>
  );
}
