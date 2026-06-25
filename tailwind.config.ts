import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        oxblood: {
          DEFAULT: "#6B2333",
          deep: "#4A1724",
        },
        brass: {
          DEFAULT: "#B08542",
          soft: "#C9A063",
        },
        ivory: "#F7F1E6",
        parchment: "#EFE6D4",
        ink: "#2A2320",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        deva: ["var(--font-deva)", "serif"],
      },
      letterSpacing: {
        crest: "0.18em",
      },
      boxShadow: {
        card: "0 1px 0 rgba(42,35,32,0.04), 0 12px 32px -16px rgba(74,23,36,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
