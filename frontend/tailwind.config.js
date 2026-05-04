/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Titillium Web', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        f1: {
          red: '#E10600',
          darkRed: '#B30500',
          black: '#0f0f13',
          dark: '#15151e',
          card: '#1a1a2e',
          cardHover: '#22223a',
          border: '#2a2a3e',
          text: '#e4e4e7',
          muted: '#71717a',
        },
        team: {
          mclaren: '#FF8000',
          redbull: '#3671C6',
          ferrari: '#E8002D',
          mercedes: '#27F4D2',
          astonMartin: '#229971',
          alpine: '#FF87BC',
          williams: '#64C4FF',
          rb: '#6692FF',
          haas: '#B6BABD',
          audi: '#E10600',
          cadillac: '#1E6B3A',
        },
      },
      animation: {
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'count': 'count 0.3s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        count: {
          '0%': { transform: 'scale(1.3)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
