import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#091824",
        navy: "#172A38",
        ivory: "#F2E9E0",
        gold: "#D5A66C",
        stone: "#B7ADA2",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { eyebrow: "0.28em" },
    },
  },
  plugins: [],
};
export default config;
