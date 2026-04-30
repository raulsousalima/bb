import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // === Barbara Balduini Design Tokens ===
        bg: {
          primary: "rgb(var(--bg-primary) / <alpha-value>)",
          secondary: "rgb(var(--bg-secondary) / <alpha-value>)",
          card: "rgb(var(--bg-card) / <alpha-value>)",
          nav: "rgb(var(--bg-nav) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          dark: "#B8A888",
          light: "#E8DCC8",
        },
        text: {
          primary: "rgb(var(--text-primary) / <alpha-value>)",
          secondary: "rgb(var(--text-secondary) / <alpha-value>)",
          muted: "rgb(var(--text-secondary) / <alpha-value>)",
        },
        border: {
          subtle: "rgb(var(--border-color) / 0.08)",
          medium: "rgb(var(--border-color) / 0.12)",
        },
      },
      fontFamily: {
        sans: ["Syne", "system-ui", "sans-serif"],
        signature: ["Great Vibes", "cursive"],
      },
      fontSize: {
        "hero": ["clamp(3.5rem,8vw,7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "section": ["clamp(2rem,4vw,3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "card-title": ["clamp(1.25rem,2vw,1.75rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        "section": "120px",
        "section-sm": "80px",
        "nav-height": "80px",
      },
      borderRadius: {
        "pill": "9999px",
        "card": "16px",
        "card-lg": "24px",
      },
      backdropBlur: {
        "nav": "20px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "marquee": "marquee 30s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        "fade-up": "fade-up 0.7s ease forwards",
        "fade-in": "fade-in 0.5s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
