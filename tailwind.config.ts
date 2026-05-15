import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-clash)", "system-ui", "sans-serif"],
        body: ["var(--font-cabinet)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#04080F",
          2: "#070D18",
          3: "#0A1220",
          4: "#0F1A2E",
          5: "#162038",
        },
        jade: {
          DEFAULT: "#00D4AA",
          bright: "#00FFCC",
          dim: "#00A07A",
        },
        bone: {
          DEFAULT: "#EDE8DC",
          2: "#B8B2A4",
          3: "#6E6A62",
          4: "#3A3832",
        },
        crimson: "#FF4757",
        amber: "#FFB347",
        sky: "#4FC3F7",
      },
      animation: {
        ticker: "ticker 55s linear infinite",
        "pulse-dot": "pulse-dot 2s ease infinite",
        scan: "scan 3.2s ease-in-out infinite",
        fadein: "fadein 0.7s ease both",
      },
      keyframes: {
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgba(0,212,170,0.5)" },
          "70%": { boxShadow: "0 0 0 8px rgba(0,212,170,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0,212,170,0)" },
        },
        scan: {
          "0%": { top: "-2px", opacity: "0" },
          "5%": { opacity: "1" },
          "95%": { opacity: "1" },
          "100%": { top: "calc(100% + 2px)", opacity: "0" },
        },
        fadein: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
