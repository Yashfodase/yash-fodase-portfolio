/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0b0d',
          900: '#111113',
          850: '#151518',
          800: '#1b1b1f',
          700: '#26262b',
          600: '#3a3a42',
          500: '#5a5a64',
          400: '#8a8a94',
          300: '#b8b8c0',
        },
        paper: {
          50: '#faf9f7',
          100: '#f5f4f1',
          200: '#eceae5',
          300: '#ddd9d1',
          400: '#c5bfb4',
        },
        cobalt: {
          400: '#3b82f6',
          500: '#2563eb',
          600: '#1d4ed8',
        },
        silver: {
          400: '#c9c9cf',
          500: '#a8a8b0',
          600: '#88888f',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
        wide2: '0.12em',
        wide3: '0.2em',
        wide4: '0.32em',
      },
      maxWidth: {
        edge: '1600px',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in': 'fadeIn 1.1s ease forwards',
        'scale-in': 'scaleIn 1.1s cubic-bezier(0.16,1,0.3,1) forwards',
        marquee: 'marquee 38s linear infinite',
        'blink': 'blink 1.4s steps(2) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%,100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
