import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          50: "#f2f7ff",
          100: "#dce9ff",
          200: "#b3cfff",
          300: "#87b3ff",
          400: "#5f98ff",
          500: "#377eff",
          600: "#1e65e6",
          700: "#124dc3",
          800: "#0f3c9a",
          900: "#0c2f78"
        }
      }
    }
  },
  plugins: []
};

export default config;
