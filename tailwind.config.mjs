import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#b9e5fe",
          300: "#7cd1fd",
          400: "#36bafa",
          500: "#0c9eeb",
          600: "#0078c9",
          700: "#0160a3",
          800: "#065286",
          900: "#0b446f",
          950: "#072b4a"
        },
        accent: {
          400: "#2dd4a8",
          500: "#14b892",
          600: "#0d9b7a"
        }
      },
      boxShadow: {
        panel: "0 24px 80px -32px rgba(7, 43, 74, 0.32)",
        soft: "0 18px 48px -24px rgba(2, 32, 71, 0.22)"
      },
      fontFamily: {
        sans: ['"Noto Sans JP Variable"', "sans-serif"]
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(to right, rgba(12,158,235,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(12,158,235,0.08) 1px, transparent 1px)",
        "surface-glow":
          "radial-gradient(circle at top left, rgba(54,186,250,0.14), transparent 38%), radial-gradient(circle at bottom right, rgba(20,184,146,0.12), transparent 42%)"
      },
      animation: {
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.8s ease-out infinite",
        "fade-up": "fadeUp 0.8s ease-out both"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseRing: {
          "0%": { transform: "scale(0.92)", opacity: "0.55" },
          "100%": { transform: "scale(1.2)", opacity: "0" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: [forms]
};
