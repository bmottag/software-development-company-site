module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(210, 15%, 90%)",
        input: "hsl(210, 15%, 90%)",
        ring: "hsl(225, 75%, 40%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(210, 20%, 10%)",
        primary: {
          DEFAULT: "hsl(225, 75%, 40%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(225, 55%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(190, 85%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(210, 20%, 98%)",
          foreground: "hsl(210, 20%, 15%)",
        },
        success: {
          DEFAULT: "hsl(155, 65%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(35, 90%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        gray: {
          50: "hsl(210, 20%, 98%)",
          100: "hsl(210, 15%, 95%)",
          200: "hsl(210, 15%, 90%)",
          300: "hsl(210, 10%, 80%)",
          400: "hsl(210, 9%, 65%)",
          500: "hsl(210, 8%, 50%)",
          600: "hsl(210, 9%, 40%)",
          700: "hsl(210, 10%, 30%)",
          800: "hsl(210, 16%, 20%)",
          900: "hsl(210, 20%, 10%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(210, 20%, 98%)",
          foreground: "hsl(210, 10%, 30%)",
        },
        accent: {
          DEFAULT: "hsl(190, 85%, 55%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(210, 20%, 10%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(210, 20%, 10%)",
        },
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(225, 75%, 40%) 0%, hsl(190, 85%, 55%) 100%)',
        'gradient-2': 'linear-gradient(135deg, hsl(225, 75%, 45%) 0%, hsl(225, 55%, 55%) 100%)',
        'button-border-gradient': 'linear-gradient(135deg, hsl(190, 85%, 65%), hsl(225, 75%, 35%))',
      },
      letterSpacing: {
        tighter: '-0.025em',
      },
      lineHeight: {
        tight: '1.2',
        relaxed: '1.5',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
