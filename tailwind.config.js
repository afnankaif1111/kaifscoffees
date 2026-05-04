/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-clash)', 'serif'],
        body: ['var(--font-outfit)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        kaif: {
          50:  '#fdf8f0',
          100: '#faefd9',
          200: '#f4dab2',
          300: '#ecc07f',
          400: '#e29f4a',
          500: '#d4842a',
          600: '#c16a1f',
          700: '#a0511c',
          800: '#82421d',
          900: '#6a381a',
          950: '#3a1b0b',
        },
        cream: {
          50:  '#fffef9',
          100: '#fdfbef',
          200: '#faf5d4',
          300: '#f5ecab',
          400: '#eddd78',
          500: '#e2c94a',
          600: '#c9a927',
        },
        espresso: {
          50:  '#f9f5f0',
          100: '#f0e8db',
          200: '#deccb5',
          300: '#c8a885',
          400: '#b5875c',
          500: '#a26d42',
          600: '#8b5635',
          700: '#71422d',
          800: '#5e3828',
          900: '#4f3024',
          950: '#2a1710',
        },
      },
      backgroundImage: {
        'grain': "url('/noise.png')",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(212, 132, 42, 0.4)',
        'glow-lg': '0 0 40px rgba(212, 132, 42, 0.3)',
        'inner-glow': 'inset 0 0 20px rgba(212, 132, 42, 0.1)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
