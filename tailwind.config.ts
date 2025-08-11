import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem"
    },
    extend: {
      colors: {
        accent: {
          DEFAULT: "#9B7CF5",
          soft: "#BBA7FF",
          deep: "#7C5BE6"
        }
      },
      boxShadow: {
        glass: "inset 0 1px 0 0 rgba(255,255,255,.25), 0 8px 30px rgba(0,0,0,.12)"
      },
      borderRadius: {
        xl: "18px",
        "2xl": "28px"
      }
    }
  },
  plugins: []
};
export default config;