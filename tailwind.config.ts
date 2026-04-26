import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Orbitron", "Space Grotesk", "Arial Narrow", "sans-serif"],
        body: ["Space Grotesk", "Inter", "system-ui", "sans-serif"]
      },
      colors: {
        blackglass: "#0A0A0A",
        carbon: "#111111",
        ash: "#888888"
      },
      boxShadow: {
        "soft-white": "0 0 80px rgb(255 255 255 / 0.08)",
        "inner-white": "inset 0 0 60px rgb(255 255 255 / 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
