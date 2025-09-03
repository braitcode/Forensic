// tailwind.config.js
/** @type {import('tailwindcss').Config} */

export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-50': 'hsla(207, 94%, 88%, 1)',
        'primary-100': 'hsl(144, 60%, 67%)',
        'primary-200': 'hsl(208, 62%, 26%)',
        'primary-300': 'hsl(210, 34%, 18%)',
        'primary-400': 'hsl(222, 25%, 10%)',
        'dark': 'hsl(0, 0%, 0%)',
        'secondary-100': 'hsl(252, 11%, 91%)',
        'secondary-200': 'hsl(0, 0%, 60%)',
        'secondary-300': 'hsla(0, 0%, 30%, 1)',
        'greeny-200': 'hsl(147, 91%, 31%)',
        'teal-100': 'hsl(212, 79%, 96%)',
        'neutral-blue-200': 'hsl(244, 27%, 90%)',
        'neutral-grey-50': 'hsla(0, 11%, 89%, 1)',
        'neutral-grey-100': 'hsla(0, 0%, 97%, 1)',
        'neutral-black': 'hsla(0, 0%, 17%, 1)',
        'white': 'hsla(0, 0%, 100%, 1)',
        'off-white': 'hsl(60, 100%, 100%)',
        'red': 'hsl(351, 46%, 38%)',
        'tomato': 'hsl(28, 81%, 73%)',
        'transparents': 'hsla(0, 0%, 0%, 0)',
        'magenta-blue-100': 'hsl(244, 27%, 90%)',
        'magenta-blue-200': 'hsl(232, 10%, 71%)',
        'light-blue-100': 'hsla(224, 71%, 84%, 1)',
        'light-blue-200': 'hsla(207, 94%, 88%, 1)',
        'grey-200': 'hsla(0, 11%, 89%, 1)',
        'black-grey': 'hsla(0, 0%, 30%, 1)',
        'grey-500': 'hsla(240, 11%, 91%, 1)',
        'black-100': 'hsla(207, 95%, 8%, 1)',
        'red-100': 'hsla(351, 100%, 35%, 1)',
        'grey-400': 'hsla(0, 0%, 59%, 1)',
        'grey-600': 'hsla(224, 45%, 22%, 1)',
        'blue-blue': 'hsla(207, 53%, 50%, 1)',
        'grey-700': 'hsla(0, 0%, 58%, 1)',
        'green-100': 'hsla(147, 88%, 30%, 1)',
        'gray': 'hsla(202, 41%, 20%, 1)'
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
      },
      keyframes: {
        fadeInDrop1: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' }, // Fades in from the top
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDrop2: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },  // Fades in from the bottom
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        loadingBar: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        fadeInDrop1: 'fadeInDrop1 0.8s ease-out forwards',
        fadeInDrop2: 'fadeInDrop2 0.8s ease-out forwards',
        loadingSlow: 'loadingBar 3s linear infinite',
      },
      boxShadow: {
        custom: '-3px 0px 20px 0px rgba(0, 0, 0, 0.25)',
        'inner-custom': '-5px -11px 10.8px 0px #00000040 inset',
        customG: '1.61px 1.61px 8.03px 4.02px hsla(0, 0%, 0%, 0.1)',
      },
      
    },
  },
  plugins: [],
};
