import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          primary: "#2E3192",
          "primary-deep": "#07294D",
          accent: "#ED7123",
          border: "#D8DEF4",
          muted: "#EEF2FF",
        },
      },
      boxShadow: {
        "brand-sm": "0 18px 40px -28px rgba(7, 41, 77, 0.35)",
        "brand-lg": "0 30px 70px -35px rgba(7, 41, 77, 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;
