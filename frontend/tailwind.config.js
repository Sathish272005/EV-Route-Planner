/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ev: {
          purple:  '#7C3AED',
          purple2: '#A855F7',
          purple3: '#C084FC',
          cyan:    '#22D3EE',
          cyan2:   '#06B6D4',
          green:   '#10B981',
          green2:  '#34D399',
          warn:    '#F59E0B',
          danger:  '#EF4444',
          bg:      '#0F0A1E',
          bg2:     '#160D2E',
          card:    '#1A1035',
          card2:   '#221445',
          border:  'rgba(124,58,237,0.22)',
          border2: 'rgba(124,58,237,0.5)',
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Space Grotesk"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'fade-up':    'fadeUp 0.45s ease both',
        'slide-in':   'slideIn 0.35s cubic-bezier(.34,1.56,.64,1) both',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(18px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backdropBlur: { 24: '24px' },
    },
  },
  plugins: [],
}
