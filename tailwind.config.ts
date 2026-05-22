import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: "#FDF5F3",
          100: "#FBE9E4",
          200: "#F7D2CB",
          300: "#F2B0A5",
          400: "#EC8478",
          500: "#E85A7A",
          600: "#D8456B",
          700: "#B83558",
        },
        cream: "#FBF6F2",
        ink: "#1A1A1A",
        muted: "#6B6B6B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -8px rgba(20,20,20,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
