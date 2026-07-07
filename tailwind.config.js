/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#0a0a0f',
        period: {
          egypt: '#f59e0b',
          greece: '#e2e8f0',
          renaissance: '#fbbf24',
          dutch: '#d97706',
          impressionism: '#8b5cf6',
          modernism: '#ef4444'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif']
      }
    }
  },
  plugins: []
};
