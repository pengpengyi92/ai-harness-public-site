import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#05060a",
        panel: "#0b0f17",
        line: "rgba(255,255,255,0.11)",
        cyanline: "#4ee7ff",
        acid: "#8cffd2",
        violetline: "#a78bfa"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        line: "0 0 0 1px rgba(255,255,255,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
