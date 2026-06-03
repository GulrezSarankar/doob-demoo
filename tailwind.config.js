/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#171717',
        field: '#f3f7ee',
        clay: '#c6542f',
        court: '#18735e',
        lime: '#d9ff5a',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(23, 23, 23, 0.08)',
      },
    },
  },
  plugins: [],
};
