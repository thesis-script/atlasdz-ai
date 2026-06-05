/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060E1A',
          900: '#0A1628',
          800: '#0D1B2A',
          700: '#112236',
          600: '#1A2E42',
          500: '#1E3A52',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#F0D080',
          dark: '#8B6914',
          pale: '#E8C96A',
        },
        teal: {
          DEFAULT: '#0ABFA3',
          dark: '#079E88',
          light: '#2ED8C0',
        },
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C, #F0D080)',
        'navy-gradient': 'linear-gradient(135deg, #0A1628, #0D1B2A)',
        'topo-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cpath d='M0 200 Q100 150 200 200 Q300 250 400 200' fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.15'/%3E%3Cpath d='M0 180 Q100 130 200 180 Q300 230 400 180' fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.1'/%3E%3Cpath d='M0 220 Q100 170 200 220 Q300 270 400 220' fill='none' stroke='%23C9A84C' stroke-width='0.5' opacity='0.1'/%3E%3Cpath d='M0 160 Q100 110 200 160 Q300 210 400 160' fill='none' stroke='%23C9A84C' stroke-width='0.3' opacity='0.08'/%3E%3Cpath d='M0 240 Q100 190 200 240 Q300 290 400 240' fill='none' stroke='%23C9A84C' stroke-width='0.3' opacity='0.08'/%3E%3C/svg%3E\")",
      },
      animation: {
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'typing': 'typing 1.5s steps(3) infinite',
        'bar-fill': 'barFill 1.5s ease forwards',
      },
      keyframes: {
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201,168,76,0.6), 0 0 80px rgba(201,168,76,0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { textShadow: '0 0 10px rgba(201,168,76,0.5)' },
          to: { textShadow: '0 0 30px rgba(201,168,76,0.9), 0 0 60px rgba(201,168,76,0.3)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        typing: {
          '0%': { content: '.' },
          '33%': { content: '..' },
          '66%': { content: '...' },
          '100%': { content: '.' },
        },
        barFill: {
          from: { width: '0%' },
          to: { width: 'var(--target-width)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
