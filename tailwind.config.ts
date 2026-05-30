import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06060a",
        surface: "#0e0d18",
        line: "#1f1d33",
        muted: "#8a86b0",
        text: "#ece9ff",
        accent: "#a78bfa",      // violet (主色，对应头像底色)
        accent2: "#22d3ee",     // cyan
        accent3: "#f0abfc",     // pink/fuchsia
        gold: "#d4a017",        // 对应头像里的金色 skull
      },
      fontFamily: {
        sans: ["Space Grotesk", "ui-sans-serif", "system-ui"],
        mono: ["JetBrains Mono", "ui-monospace", "Menlo"],
        display: ["Bungee", "Space Grotesk", "sans-serif"],
      },
      boxShadow: {
        violet: "0 0 60px -10px rgba(167, 139, 250, 0.55)",
        "violet-lg": "0 0 120px -20px rgba(167, 139, 250, 0.7)",
      },
    },
  },
  plugins: [],
};
export default config;
