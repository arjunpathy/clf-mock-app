import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        panel: "#101B2C",
        ink: "#16202E",
        accent: "#2A5FD9",
        amber: "#C9862A",
        green: "#1F8F63",
        red: "#C23B3B"
      }
    }
  },
  plugins: []
};

export default config;
