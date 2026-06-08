import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          primary: "#ff2d2d",
          secondary: "#ff4d4d",
        },
        dark: {
          bg: "#050505",
          card: "#0d0d0d",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-red": "pulseRed 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,45,45,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(255,45,45,0.8)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
