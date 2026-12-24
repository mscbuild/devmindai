import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090B13",
        panel: "#111522",
        accent: "#8B5CF6",
      },
    },
  },
  plugins: [],
};

export default config;
