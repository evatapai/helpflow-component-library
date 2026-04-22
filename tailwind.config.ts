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
        // HelpFlow Design System - Updated 2026
        primary: {
          DEFAULT: '#334155', // Dark navy/slate
          foreground: '#FFFFFF', // White text on navy
        },
        secondary: {
          DEFAULT: '#FFFFFF', // White
          foreground: '#334155', // Navy text on white
        },
        accent: {
          DEFAULT: '#6366F1', // Purple/indigo
          foreground: '#FFFFFF', // White text on purple
        },
        background: '#F8FAFC', // Light grey background
        foreground: '#1E293B', // Dark text
        border: '#E2E8F0', // Light border
        muted: '#64748B', // Muted text
      },
    },
  },
  plugins: [],
};
export default config;
