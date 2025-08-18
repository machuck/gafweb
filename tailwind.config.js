/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      fontFamily: {
        // Standard narrow fonts - no external dependencies
        'narrow-light': ['Arial Narrow', 'Liberation Sans Narrow', 'Helvetica Condensed', 'DejaVu Sans Condensed', 'sans-serif'],
        'narrow-bold': ['Impact', 'Arial Black', 'Franklin Gothic Bold', 'Helvetica Black', 'sans-serif'], 
        'body': ['Arial Narrow', 'Liberation Sans Narrow', 'Helvetica Condensed', 'DejaVu Sans Condensed', 'sans-serif'],
        'sans': ['Arial Narrow', 'Liberation Sans Narrow', 'Helvetica Condensed', 'DejaVu Sans Condensed', 'sans-serif'],
      },
    },
  },
  plugins: [],
}