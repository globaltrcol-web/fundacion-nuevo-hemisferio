import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,md,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        // Fuentes del sistema: cero descargas y muy legibles
        serif: ['Georgia', 'Charter', '"Iowan Old Style"', '"Palatino Linotype"', '"Times New Roman"', 'serif'],
        sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        tinta: '#111111',
        papel: '#fbfaf6',
        marino: '#0b2545',
        dorado: '#c9a227',
        rojo: '#9b1c1c',
      },
    },
  },
  plugins: [typography],
};
