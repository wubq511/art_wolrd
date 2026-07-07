/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    'bg-period-egypt',
    'bg-period-greece',
    'bg-period-renaissance',
    'bg-period-dutch',
    'bg-period-impressionism',
    'bg-period-modernism',
    'bg-period-egypt/10',
    'bg-period-greece/10',
    'bg-period-renaissance/10',
    'bg-period-dutch/10',
    'bg-period-impressionism/10',
    'bg-period-modernism/10',
    'border-period-egypt',
    'border-period-greece',
    'border-period-renaissance',
    'border-period-dutch',
    'border-period-impressionism',
    'border-period-modernism',
    'shadow-period-egypt',
    'shadow-period-greece',
    'shadow-period-renaissance',
    'shadow-period-dutch',
    'shadow-period-impressionism',
    'shadow-period-modernism'
  ],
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
      boxShadow: {
        'period-egypt': '0 0 15px rgba(245, 158, 11, 0.6)',
        'period-greece': '0 0 15px rgba(226, 232, 240, 0.6)',
        'period-renaissance': '0 0 15px rgba(251, 191, 36, 0.6)',
        'period-dutch': '0 0 15px rgba(217, 119, 6, 0.6)',
        'period-impressionism': '0 0 15px rgba(139, 92, 246, 0.6)',
        'period-modernism': '0 0 15px rgba(239, 68, 68, 0.6)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif']
      }
    }
  },
  plugins: []
};
