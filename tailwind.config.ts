import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Official HomePlate Design System Palette
        hp: {
          cream: "var(--hp-bg-primary)", // #FFE5B8
          beige: "var(--hp-bg-secondary)", // #F7D9A8
          card: "var(--hp-card-bg)", // #FFF8EC
          cardHover: "var(--hp-card-hover)", // #FEF3DF
          brand: "var(--hp-brand)", // #95815A
          brandDark: "var(--hp-brand-dark)", // #7A6947
          brandLight: "var(--hp-brand-light)", // #B8A582
          brandSoft: "var(--hp-brand-soft)", // #F2E1BE
          text: "var(--hp-text-dark)", // #5D4B32
          textDeep: "var(--hp-text-deep)", // #453621
          textMuted: "var(--hp-text-muted)", // #7D6A4E
          border: "var(--hp-border)", // #E4C99D
          borderMuted: "var(--hp-border-muted)", // #CBB28A
          sage: "var(--hp-sage)", // #5C6E4D (natural veg/verified accent)
          terracotta: "var(--hp-terracotta)", // #9E5A3E (subtle warm alert/danger accent)
        },
        // Remapped legacy names so any secondary/admin screens stay harmonious
        forest: {
          50: "#FFF8EC",
          100: "#F7D9A8",
          200: "#E4C99D",
          300: "#CBB28A",
          400: "#B8A582",
          500: "#95815A",
          600: "#85724E",
          700: "#7A6947",
          800: "#5D4B32",
          900: "#4A3B27",
          950: "#352A1B",
        },
        warmAmber: {
          50: "#FFF8EC",
          100: "#FFE5B8",
          200: "#F7D9A8",
          300: "#E9CB98",
          400: "#D5B57E",
          500: "#B89760",
          600: "#95815A",
          700: "#7A6947",
          800: "#5D4B32",
          900: "#453621",
        },
      },
      fontFamily: {
        sans: ["var(--font-lato)", "'Lato'", "'Noto Sans Telugu'", "system-ui", "-apple-system", "sans-serif"],
        body: ["var(--font-lato)", "'Lato'", "'Noto Sans Telugu'", "sans-serif"],
        heading: ["var(--font-playfair)", "'Playfair Display'", "'Noto Sans Telugu'", "Georgia", "serif"],
        display: ["var(--font-playfair)", "'Playfair Display'", "Georgia", "serif"],
        poppins: ["var(--font-poppins)", "'Poppins'", "'Noto Sans Telugu'", "sans-serif"],
        lato: ["var(--font-lato)", "'Lato'", "'Noto Sans Telugu'", "sans-serif"],
        promotional: ["var(--font-playfair)", "'Playfair Display'", "Georgia", "serif"],
        playfair: ["var(--font-playfair)", "'Playfair Display'", "Georgia", "serif"],
        telugu: ["'Noto Sans Telugu'", "'Gautami'", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 12px rgba(93, 75, 50, 0.06), 0 1px 3px rgba(93, 75, 50, 0.04)",
        card: "0 10px 28px -10px rgba(93, 75, 50, 0.12), 0 2px 8px -2px rgba(93, 75, 50, 0.06)",
        elevated: "0 20px 44px -15px rgba(93, 75, 50, 0.18), 0 4px 12px -4px rgba(93, 75, 50, 0.08)",
        warm: "0 6px 20px -4px rgba(149, 129, 90, 0.28)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
