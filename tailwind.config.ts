import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0A4A8F",
          50: "#EAF2FB",
          100: "#CBDDF3",
          200: "#9BBCE6",
          300: "#5E91D2",
          400: "#2F6CB6",
          500: "#0A4A8F",
          600: "#083C75",
          700: "#062E5A",
          800: "#04203F",
          900: "#031628",
        },
        accent: {
          DEFAULT: "#22B8CF",
          50: "#E6FAFC",
          100: "#BCF1F6",
          300: "#5BD5DF",
          400: "#22B8CF",
          500: "#0E97AC",
          600: "#0A7E8F",
        },
        sand: {
          50: "#FAF8F4",
          100: "#F4F0E7",
          200: "#E8E1D2",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(10,74,143,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(10,74,143,0.05) 1px, transparent 1px)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,23,42,0.04), 0 8px 32px -12px rgba(10,74,143,0.18)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "Helvetica Neue", "Arial", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
      },
      maxWidth: {
        site: "1280px",
      },
      borderRadius: {
        card: "6px",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
      },
    },
  },
  plugins: [],
};

export default config;
