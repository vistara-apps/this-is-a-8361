/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(210, 90%, 95%)',
          100: 'hsl(210, 90%, 90%)',
          500: 'hsl(210, 90%, 50%)',
          600: 'hsl(210, 90%, 45%)',
          700: 'hsl(210, 90%, 40%)',
        },
        accent: {
          50: 'hsl(170, 70%, 90%)',
          100: 'hsl(170, 70%, 85%)',
          500: 'hsl(170, 70%, 55%)',
          600: 'hsl(170, 70%, 50%)',
        },
        background: 'hsl(210, 20%, 98%)',
        surface: 'hsl(210, 20%, 100%)',
        text: 'hsl(210, 20%, 10%)',
        border: 'hsl(210, 20%, 85%)',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(210, 20%, 20%, 0.08)',
        'modal': '0 12px 48px hsla(210, 20%, 20%, 0.16)',
        'input': '0 2px 8px hsla(210, 20%, 20%, 0.04)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}