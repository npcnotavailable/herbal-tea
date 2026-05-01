import { create } from "zustand";

export type Section = "home" | "product" | "experience" | "about";
export type AIStatus = "idle" | "listening" | "processing" | "speaking";

interface NavigationState {
  activeSection: Section;
  setActiveSection: (section: Section) => void;

  aiStatus: AIStatus;
  setAIStatus: (status: AIStatus) => void;

  isAITransitioning: boolean;
  setAITransitioning: (transitioning: boolean) => void;

  navigateTo: (section: Section) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeSection: "home",
  setActiveSection: (section) => set({ activeSection: section }),

  aiStatus: "idle",
  setAIStatus: (status) => set({ aiStatus: status }),

  isAITransitioning: false,
  setAITransitioning: (transitioning) => set({ isAITransitioning: transitioning }),

  navigateTo: (section) => {
    set({ isAITransitioning: true, aiStatus: "processing" });

    // Simulate AI-driven transition delay
    setTimeout(() => {
      set({ activeSection: section, isAITransitioning: false, aiStatus: "idle" });
    }, 600);
  },
}));
