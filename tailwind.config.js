/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tanishq-inspired palette
        maroon: {
          DEFAULT: '#7a1330',
          dark: '#5a0d23',
          light: '#9c2745',
          50: '#fdf2f5',
        },
        gold: {
          DEFAULT: '#c6a04e',
          light: '#e6cd8f',
          dark: '#9c7a2e',
        },
        cream: '#fbf6ef',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -8px rgba(122, 19, 48, 0.18)',
      },
    },
  },
  plugins: [],
};
