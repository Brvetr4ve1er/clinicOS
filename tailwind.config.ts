import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "4rem",
      },
      screens: {
        "2xl": "1240px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          light: "hsl(var(--primary-light))",
          deep: "hsl(var(--primary-deep))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          light: "hsl(var(--accent-light))",
          deep: "hsl(var(--accent-deep))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        // Legacy WhatsApp green — kept ONLY for the icon glyph, NOT for buttons.
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#20b858",
        },
        surface: {
          DEFAULT: "hsl(var(--surface))",
          alt: "hsl(var(--surface-alt))",
          paper: "hsl(var(--surface-paper))",
        },
        ink: "hsl(var(--foreground))",
        ivory: "hsl(var(--background))",
        slate: {
          50:  "hsl(var(--slate-50))",
          100: "hsl(var(--slate-100))",
          200: "hsl(var(--slate-200))",
          300: "hsl(var(--slate-300))",
          400: "hsl(var(--slate-400))",
          500: "hsl(var(--slate-500))",
          600: "hsl(var(--slate-600))",
          700: "hsl(var(--slate-700))",
          800: "hsl(var(--slate-800))",
          900: "hsl(var(--slate-900))",
        },
      },
      fontFamily: {
        // Body / sans = Inter (calm, premium at light weight)
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        // Display = Montserrat (confident geometric, heavy weights only)
        display: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        // Emphasis spans reuse the display stack
        serif: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        // Eyebrows + metadata = Space Mono
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
        // Arabic kept
        arabic: ["var(--font-noto-arabic)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.025em",
        tightest: "-0.04em",
        eyebrow: "0.22em",
      },
      borderRadius: {
        // Verdant scale — 8 / 12 / 18 / 28 / pill
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        // Verdant warm-ink shadows
        sm:        "var(--sh-sm)",
        DEFAULT:   "var(--sh-md)",
        md:        "var(--sh-md)",
        lg:        "var(--sh-lg)",
        soft:      "var(--sh-md)",
        "soft-lg": "var(--sh-lg)",
        accent:    "var(--sh-accent)",
        pulse:     "0 0 12px rgba(47,125,91,0.55)",
        "inset-hair": "inset 0 0 0 1px hsl(var(--border) / 0.6)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200, 80, 44, 0.45)" },
          "50%":      { boxShadow: "0 0 0 14px rgba(200, 80, 44, 0)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-100% - 1rem))" },
        },
        "marquee-vertical": {
          "0%":   { transform: "translateY(0)" },
          "100%": { transform: "translateY(calc(-100% - 1rem))" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "0 0" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0) scale(1)" },
          "33%":      { transform: "translate(30px, -50px) scale(1.1)" },
          "66%":      { transform: "translate(-20px, 20px) scale(0.9)" },
        },
        "word-in": {
          "0%":   { opacity: "0", transform: "translateY(36px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "word-out": {
          "0%":   { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-36px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "pulse-glow": "pulse-glow 2.6s ease-out infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee 28s linear infinite reverse",
        "marquee-slow": "marquee 42s linear infinite",
        "marquee-fast": "marquee 18s linear infinite",
        "marquee-vertical": "marquee-vertical 28s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        blob: "blob 18s ease-in-out infinite",
        "word-in": "word-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "word-out": "word-out 0.45s cubic-bezier(0.55, 0, 0.68, 0.53) forwards",
      },
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": theme("colors.foreground / 0.85"),
            "--tw-prose-headings": theme("colors.foreground"),
            "--tw-prose-links": theme("colors.primary.DEFAULT"),
            "--tw-prose-bold": theme("colors.foreground"),
            "--tw-prose-quotes": theme("colors.foreground / 0.7"),
            maxWidth: "70ch",
          },
        },
      }),
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};

export default config;
