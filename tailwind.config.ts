import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Queen Rene Designs — gold + cream + ink + racing red
        brand: {
          gold: "#d4a24a",
          "gold-deep": "#a4762c",
          "gold-light": "#edd4ab",
          cream: "#fcf8f5",
          sand: "#f3e2d2",
          ink: "#0d0d0d",
          red: "#c8102e",
        },
        ink: "hsl(var(--ink))",
        gold: "hsl(var(--gold))",
        "gold-deep": "hsl(var(--gold-deep))",
        "gold-light": "hsl(var(--gold-light))",
        // Semantic color mappings using brand colors
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        'brand-script': ['Great Vibes', 'Dancing Script', 'cursive'],
        'brand-display': ['Montserrat', 'system-ui', 'sans-serif'],
        'brand-sans': ['Inter', 'system-ui', 'sans-serif'],
        'typewriter': ['Courier Prime', 'Courier New', 'monospace'],
        'typewriter-textured': ['Inconsolata', 'Courier New', 'monospace'],
        'typewriter-code': ['Fira Code', 'Courier New', 'monospace'],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
