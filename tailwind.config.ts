import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#722F37",
          dark: "#5C252C"
        },
        midnight: "#1E3A5F",
        gold: {
          DEFAULT: "#C9A227",
          light: "#D4AF37"
        },
        ivory: "#FFFFF0",
        cream: "#FAF8F5",
        "gray-light": "#F5F3F0"
      },
      fontFamily: {
        serif: ["var(--font-body)", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["var(--font-ui)", "system-ui", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

