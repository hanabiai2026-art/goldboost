import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0d0b07',
        surface: '#141109',
        'surface-2': '#1c170c',
        border: '#2d2416',
        'border-light': '#3d3020',
        primary: {
          DEFAULT: '#d97706',
          hover: '#f59e0b',
          light: '#fbbf24',
        },
        gold: {
          DEFAULT: '#eab308',
          light: '#facc15',
          dim: '#a16207',
        },
        cyan: '#06b6d4',
        'text-primary': '#f1f5f9',
        'text-muted': '#94a3b8',
        'text-dim': '#475569',
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(217,119,6,0.3), transparent)',
        'card-glow': 'linear-gradient(135deg, rgba(217,119,6,0.1), rgba(234,179,8,0.08))',
      },
      boxShadow: {
        glow: '0 0 30px rgba(217,119,6,0.25)',
        'glow-gold': '0 0 30px rgba(234,179,8,0.2)',
        'glow-sm': '0 0 12px rgba(217,119,6,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
