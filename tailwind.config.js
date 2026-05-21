/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      '#080C12',
        surface: '#0D1520',
        'surface-2': '#0F1A28',
        border:  '#111C2E',
        accent:  '#38BDF8',
        'accent-green': '#6EE7B7',
        'accent-amber': '#F59E0B',
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
