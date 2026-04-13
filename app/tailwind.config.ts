import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        display: ['"Satoshi"', "system-ui", "sans-serif"],
        sans: ['"Satoshi"', "system-ui", "sans-serif"],
        serif: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        cream: {
          50: "#FBF8F1",
          100: "#F5F0E4",
          200: "#EDE4D0",
          300: "#E3D6B7",
        },
        volcanic: {
          50: "#E8EBE5",
          100: "#C6CEBF",
          300: "#6C7D63",
          500: "#3E4F37",
          700: "#233019",
          900: "#0F1A0B",
        },
        ochre: {
          300: "#E6B76A",
          500: "#C88A2B",
          700: "#8F5E14",
        },
        terracotta: {
          500: "#B44A29",
        },
        ink: "#0B0C0A",
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "grain-shift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-3%, 2%)" },
          "50%": { transform: "translate(2%, -1%)" },
          "75%": { transform: "translate(-1%, 3%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        grain: "grain-shift 8s steps(4) infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
