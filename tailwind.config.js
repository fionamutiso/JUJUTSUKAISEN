/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        surface2: '#1a1a1a',
        primary: '#6a0dad',
        accent: '#00f0ff',
        danger: '#8b0000',
        'danger-bright': '#ff2020',
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        body: ['"Rajdhani"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
