import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#000000", // Pure black
        bunker: "#121212", // Slightly lighter for cards
        smoke: "#F5F5F7", // Apple-ish off-white text
        signal: "#FF3B30", // Apple System Red
        magic: "#8E8E93", // Apple System Gray (Secondary)
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        mono: ["var(--font-jetbrains-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
