import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        clinic: {
          50: "#f1fbff",
          100: "#dff5fc",
          200: "#b9eaf6",
          500: "#269bb8",
          600: "#16809e",
          900: "#103b4b"
        }
      }
    }
  },
  plugins: []
};

export default config;
