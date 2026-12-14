/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Arimo', 'Arial', 'sans-serif'],
      },
      colors: {
        'canvas': '#F4F7FC',
        'rail': '#242424',
        'ink': {
          DEFAULT: '#17233D',
          heading: '#17233D',
          body: '#263653',
          secondary: '#4D5F7E',
        },
        muted: {
          DEFAULT: '#6B7C93',
          light: '#91A0BA',
          subtle: '#7A8EAF',
        },
        line: {
          DEFAULT: '#DCE5F2',
          soft: '#E2EAFA',
          card: '#E1E8F2',
        },
        brand: {
          DEFAULT: '#1764E8',
          primary: '#2459ED',
          dark: '#194BD4',
          soft: '#E8EFFF',
          pale: '#EDF3FF',
        },
        success: {
          DEFAULT: '#079B67',
          soft: '#D8F7E9',
          text: '#079767',
          dark: '#07865B',
        },
        warning: {
          DEFAULT: '#FFBF24',
          soft: '#FFF0C6',
          text: '#B8790B',
          dark: '#EFAD13',
        },
        danger: {
          DEFAULT: '#F04449',
          soft: '#FFE0E1',
          logout: '#F3333B',
          text: '#B81C1C',
          dark: '#D9343A', 
        },
      },
      boxShadow: {
        modal: '0 16px 46px rgba(19, 31, 52, 0.2)',
        auth: '0 18px 55px rgba(31, 50, 82, 0.08)',
        toast: '0 8px 25px rgba(23, 35, 61, 0.2)',
      },
    },
  },
  plugins: [],
}

