import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        room: {
          bg: "#050505",
          panel: "#0F0F10",
          accent: "#F4E7C1",
          text: "#FFFFFF",
          muted: "rgba(255,255,255,0.6)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(6px, -10px)" },
        },
        drift2: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(-8px, 8px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.6" },
        },
        eq: {
          "0%, 100%": { height: "3px" },
          "50%": { height: "11px" },
        },
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        drift2: "drift2 18s ease-in-out infinite",
        glowPulse: "glowPulse 8s ease-in-out infinite",
        eq1: "eq 1.1s ease-in-out infinite",
        eq2: "eq 0.8s ease-in-out infinite",
        eq3: "eq 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
