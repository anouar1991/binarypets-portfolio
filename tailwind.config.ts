import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // BinaryPets Brand Colors
        "space-blue": {
          DEFAULT: "#0a1628",
          50: "#0d1e36",
          100: "#0a1628",
          200: "#081220",
          300: "#060e18",
          400: "#040a10",
          500: "#020508",
        },
        "electric-cyan": {
          DEFAULT: "#00d4ff",
          50: "#e6faff",
          100: "#b3f0ff",
          200: "#80e6ff",
          300: "#4ddbff",
          400: "#1ad1ff",
          500: "#00d4ff",
          600: "#00aad9",
          700: "#0080b3",
          800: "#00558c",
          900: "#002b66",
        },
        "coral": {
          DEFAULT: "#ff6b6b",
          50: "#fff0f0",
          100: "#ffd9d9",
          200: "#ffb3b3",
          300: "#ff8c8c",
          400: "#ff6b6b",
          500: "#ff4a4a",
          600: "#e63939",
          700: "#cc2929",
          800: "#b31818",
          900: "#990808",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "JetBrains Mono", "Fira Code", "Consolas", "monospace"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
