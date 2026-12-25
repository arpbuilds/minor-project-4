/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#E9E0D4',
          100: '#E5DDD2',
          600: '#2B211D',
          700: '#211915',
          900: '#211915',
        },
        champagne: '#B69A70',
        cream: '#FFFCF7',
        slate: {
          50: '#F5F0E8',
          100: '#EEE8DF',
          200: '#E5DDD2',
          300: '#D8CFC3',
          400: '#A89D92',
          500: '#8A8178',
          600: '#77685B',
          700: '#51443B',
          800: '#392D27',
          900: '#2B211D',
        },
      },
    },
  },
  plugins: [],
}
