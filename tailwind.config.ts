import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        bg: "var(--color-bg)",
        card: "var(--color-card)",
        muted: "var(--color-muted)",
        text: "var(--color-text)",
      },
      borderRadius: {
        default: "var(--radius-default)",
      },
      boxShadow: {
        default: "var(--shadow-default)",
      },
    },
  },
  plugins: [],
};

export default config;
