
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Rubik", "system-ui", "sans-serif"],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        },
        custom: {
          green: "#29e45c",
          navy: "#03062f",
          white: "#fdfdfd",
          purple: "#3e3f5f",
          gray: "#c1c1cb",
          yellow: "#ffde59",
          red: "#c60c0c",
        },
        dashboard: {
          primary: "#03062f", // Navy
          secondary: "#3e3f5f", // Purple
          accent: "#ffde59", // Yellow
          muted: "#c1c1cb", // Gray
          red: "#c60c0c", // Red
          green: "#29e45c", // Green
          white: "#fdfdfd", // White
        },
      },
      boxShadow: {
        'brand': '0 4px 14px 0 rgba(41, 228, 92, 0.15)',
        'brand-hover': '0 6px 20px rgba(41, 228, 92, 0.23)',
        'navy': '0 4px 14px 0 rgba(3, 6, 47, 0.15)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #29e45c 0%, #25cc52 100%)',
        'gradient-navy': 'linear-gradient(135deg, #03062f 0%, #1e2153 100%)',
        'gradient-card': 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
