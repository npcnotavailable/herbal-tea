import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0a0a0f",
          cream: "#faf9f6",
          accent: "#d4af37",
          muted: "#9ca3af",
        },
        midnight: "#0a0a0f",
        charcoal: "#1a1a1e",
        platinum: "#e8e8ea",
        "soft-gold": "#d4af37",
        "muted-silver": "#9ca3af",
        "warm-cream": "#faf9f6",
        forest: "#0a0a0f",
        sage: "#d4af37",
        cyan: "#d4af37",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.12em",
      },
    },
  },
  plugins: [],
};

export default config;
