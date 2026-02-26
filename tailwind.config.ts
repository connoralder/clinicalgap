import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          200: "#bce0ff",
          300: "#8eccff",
          400: "#59aeff",
          500: "#3b8dfc",
          600: "#1e6cf1",
          700: "#1757de",
          800: "#1946b4",
          900: "#1a3f8e",
          950: "#152856",
        },
        mint: {
          50: "#effef4",
          100: "#d9ffe6",
          200: "#b5fdce",
          300: "#7cf8a9",
          400: "#3deb7d",
          500: "#15d35b",
          600: "#0aaf48",
          700: "#0c893c",
          800: "#106c34",
          900: "#10582d",
        },
      },
    },
  },
  plugins: [],
};

export default config;

