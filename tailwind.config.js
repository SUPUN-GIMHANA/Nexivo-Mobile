/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        Kavoon: ['Kavoon_400Regular', 'serif'],
        Karla: ['Karla_400Regular', 'sans-serif'],
        KarlaBold: ['Karla_700Bold', 'sans-serif'],
      },
      backgroundImage: {
        splash: "url('@/assets/images/bg.jpg')",
      },
    },
  },
  plugins: [],
};
