/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#080d14',
          card: '#0e1520',
          hover: '#141e2e',
          border: '#1a2540',
        },
        brand: {
          DEFAULT: '#00d4aa',
          dim: '#00d4aa22',
          muted: '#00d4aa66',
          dark: '#007a62',
        },
        accent: {
          blue: '#4f8ef7',
          purple: '#9b6dff',
          amber: '#f4a535',
          red: '#ff5252',
        },
        text: {
          primary: '#e8f0fe',
          secondary: '#8a9ab5',
          muted: '#4a5570',
        },
      },
      boxShadow: {
        card: '0 0 0 1px #1a2540, 0 4px 24px rgba(0,0,0,0.4)',
        glow: '0 0 24px rgba(0, 212, 170, 0.15)',
        'glow-sm': '0 0 12px rgba(0, 212, 170, 0.1)',
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(26,37,64,0.4) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(26,37,64,0.4) 1px, transparent 1px)`,
        'brand-gradient': 'linear-gradient(135deg, #00d4aa, #4f8ef7)',
        'card-gradient': 'linear-gradient(135deg, #0e1520, #111c2e)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(0,212,170,0.1)' },
          '50%': { boxShadow: '0 0 24px rgba(0,212,170,0.3)' },
        },
      },
    },
  },
  plugins: [],
}
