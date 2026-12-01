import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0E7490', dark: '#155E75', light: '#ECFEFF' },
        safe: { DEFAULT: '#16A34A', bg: '#DCFCE7', ink: '#166534' },
        watch: { DEFAULT: '#D97706', bg: '#FEF3C7', ink: '#92400E' },
        danger: { DEFAULT: '#DC2626', bg: '#FEE2E2', ink: '#991B1B' },
        ink: { DEFAULT: '#0F172A', muted: '#475569' },
        line: '#E2E8F0',
        page: '#F8FAFC',
      },
      fontFamily: {
        sans: ['var(--font-hind)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(220,38,38,0.45)' },
          '70%': { boxShadow: '0 0 0 12px rgba(220,38,38,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(220,38,38,0)' },
        },
        'call-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        'call-ring': 'call-ring 1.6s ease-out infinite',
        'fade-up': 'fade-up 0.4s ease-out both',
        'slide-up': 'slide-up 0.3s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
