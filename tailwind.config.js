/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#f20d0d',
        'background-light': '#f8f5f5',
        'background-dark': '#121212',
        'card-dark': '#1a1a1a',
        'border-dark': '#2a2a2a',
      },
      fontFamily: {
        'display': ['Lexend', 'sans-serif'],
      },
      borderRadius: {
        'DEFAULT': '0.25rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        'full': '9999px'
      },
    },
  },
  plugins: [],
}

