import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  safelist: [
    "text-accent",
    "text-cyan",
    "text-success",
    "text-warning",
    "border-accent",
    "border-cyan",
    "border-success",
    "border-warning",
  ],
  theme: {
    extend: {
      colors: {
        void: "var(--c-void)",
        base: "var(--c-base)",
        elevated: "var(--c-elevated)",
        overlay: "var(--c-overlay)",
        accent: "var(--c-accent)",
        cyan: "var(--c-accent-2)",
        success: "var(--c-success)",
        warning: "var(--c-warning)",
        pink: "var(--c-pink)",
        "t-primary": "var(--t-primary)",
        "t-secondary": "var(--t-secondary)",
        "t-muted": "var(--t-muted)",
      },
      fontFamily: {
        syne: ["var(--font-syne)", "Syne", "sans-serif"],
        mono: ["var(--font-mono)", "Space Mono", "monospace"],
        outfit: ["var(--font-outfit)", "Outfit", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 35s) linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
