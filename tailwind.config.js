/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '1.5rem',
        lg: '2.5rem',
        xl: '3.5rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
    extend: {
      /* Full 0–100 opacity scale so `/8`, `/12`, `/65` modifiers all resolve. */
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]),
      ),
      colors: {
        ink: {
          DEFAULT: '#080808',
          900: '#080808',
          800: '#0d0e10',
          700: '#111315',
          600: '#16191c',
          500: '#1d2124',
        },
        charcoal: '#111315',
        gold: {
          DEFAULT: '#C99A4A',
          soft: '#E0B866',
          deep: '#A87F36',
        },
        offwhite: '#F5F3EE',
        mutedgray: '#A6A6A6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 7vw, 6rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 5.2vw, 4.5rem)', { lineHeight: '1.06', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.9rem, 3.6vw, 3.25rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.55rem, 2.6vw, 2.35rem)', { lineHeight: '1.15' }],
        eyebrow: ['0.72rem', { lineHeight: '1.1', letterSpacing: '0.34em' }],
      },
      spacing: {
        section: 'clamp(4.5rem, 9vw, 9rem)',
      },
      maxWidth: {
        prose: '68ch',
      },
      boxShadow: {
        card: '0 18px 50px -24px rgba(0,0,0,0.85)',
        'card-hover': '0 34px 80px -28px rgba(0,0,0,0.95)',
        gold: '0 12px 40px -12px rgba(201,154,74,0.45)',
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, rgba(201,154,74,0) 0%, rgba(201,154,74,0.85) 50%, rgba(201,154,74,0) 100%)',
        'fade-bottom': 'linear-gradient(180deg, rgba(8,8,8,0) 0%, rgba(8,8,8,0.55) 55%, rgba(8,8,8,0.96) 100%)',
        'fade-left': 'linear-gradient(90deg, rgba(8,8,8,0.93) 0%, rgba(8,8,8,0.6) 48%, rgba(8,8,8,0.1) 100%)',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'gold-sweep': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'gold-sweep': 'gold-sweep 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
};
