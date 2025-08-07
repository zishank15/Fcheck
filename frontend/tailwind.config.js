// tailwind.config.js
module.exports = {
  darkMode: 'class',   // you already have this
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
