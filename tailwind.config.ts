import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        quiet: "0 18px 60px rgba(23, 40, 43, 0.10)",
        dusk: "0 20px 80px rgba(0, 0, 0, 0.35)"
      },
      colors: {
        phthalo: {
          50: "#e8f3f4",
          100: "#c9e3e8",
          500: "#0b5d72",
          700: "#084858",
          900: "#052a35"
        },
        paper: "#f7f0e6",
        ink: "#172024",
        moss: "#64745c",
        clay: "#ad7155",
        pollen: "#d5a542",
        plum: "#67516d"
      }
    }
  },
  plugins: []
} satisfies Config;
