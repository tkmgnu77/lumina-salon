import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FBF7EF",
        linen: "#EFE4D5",
        sand: "#D8C4AA",
        cocoa: "#6E5644",
        espresso: "#3F3028",
        sage: "#7B8A78",
        blush: "#C99184",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(63, 48, 40, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
