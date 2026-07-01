/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#ff5800",
          hover: "#e55300",
          light: "#ff8c00",
          foreground: "#ffffff",
        },
        dark: {
          DEFAULT: "#1c1917",
          secondary: "#2b2b2b",
        },
        grey: {
          text: "#44403c",
          line: "#a8a29e",
          light: "#e7e5e4",
          bg: "#f5f5f5",
        },
        green: {
          DEFAULT: "#a5cd50",
          dark: "#84a83e",
          light: "#e1f0c6",
        },
        blue: {
          DEFAULT: "#0073e6",
          dark: "#004885",
          footer: "#d5e8f7",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        general: ['GeneralSans', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 5vw + 1rem, 6.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-l': ['clamp(2.25rem, 3.5vw + 0.5rem, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-m': ['clamp(1.75rem, 1.5vw + 0.5rem, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '400' }],
        'h1': ['clamp(1.5rem, 1.5vw + 0.5rem, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '400' }],
        'h2': ['clamp(1.25rem, 1vw + 0.25rem, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '400' }],
        'h3': ['clamp(1.125rem, 0.75vw + 0.25rem, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '400' }],
        'h4': ['clamp(1rem, 0.5vw + 0.25rem, 1.25rem)', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '400' }],
        'h5': ['clamp(0.875rem, 0.25vw + 0.25rem, 1rem)', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '400' }],
        'body-l': ['clamp(1.125rem, 0.75vw + 0.25rem, 1.5rem)', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '300' }],
        'body': ['clamp(1rem, 0.25vw + 0.25rem, 1.125rem)', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '300' }],
        'body-s': ['clamp(0.875rem, 0.125vw + 0.25rem, 1rem)', { lineHeight: '1.4', letterSpacing: '0em', fontWeight: '300' }],
        'caption-l': ['clamp(0.875rem, 0.125vw + 0.25rem, 1rem)', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '500' }],
        'caption': ['clamp(0.75rem, 0.125vw + 0.125rem, 0.875rem)', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '400' }],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
        '10': '10px',
        '16': '16px',
      },
      spacing: {
        'section-xl': 'clamp(80px, 8vw, 180px)',
        'section-l': 'clamp(60px, 6vw, 120px)',
        'section-m': 'clamp(40px, 4vw, 80px)',
        'section-s': 'clamp(20px, 2vw, 40px)',
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'card': '0 2px 8px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.08)',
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
        "bounce-chevron": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        "pulse-logo": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "bounce-chevron": "bounce-chevron 1.5s ease-in-out infinite",
        "pulse-logo": "pulse-logo 1s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
