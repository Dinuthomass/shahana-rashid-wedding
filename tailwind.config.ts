import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: "#003B2E",
          dark: "#002C22",
          deeper: "#001B15",
        },
        gold: {
          DEFAULT: "#D4A62A",
          bright: "#E5B94A",
          soft: "#C9A34A",
          faint: "#B4924A",
        },
        ivory: "#F3ECD9",
      },
      fontFamily: {
        script: ["var(--font-script)", "cursive"],
        serif: ["var(--font-serif)", "serif"],
        arabic: ["var(--font-arabic)", "serif"],
      },
      maxWidth: {
        invite: "760px",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.75" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-10px) translateX(4px)" },
        },
        giftBounce: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-9px)" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 1.1s ease-out forwards",
        glow: "glow 3.5s ease-in-out infinite",
        drift: "drift 6s ease-in-out infinite",
        "gift-bounce": "giftBounce 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
