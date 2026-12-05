/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        rb: '#174C9B',
        nv: '#102D56',
        bg: '#F5F7FB',
        ch: '#202831',
        sb: '#EAF1FA',
        tx: '#172B49',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      screens: {
        'max-1250': { max: '1250px' },
        'max-1000': { max: '1000px' },
        'max-600': { max: '600px' },
      },
    },
  },
  plugins: [],
};
