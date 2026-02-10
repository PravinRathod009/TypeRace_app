/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          pink: '#ff006e',
          blue: '#00f5ff',
          green: '#00ff41',
          yellow: '#ffbe0b',
          purple: '#8338ec',
        },
        dark: {
          900: '#0a0e27',
          800: '#131730',
          700: '#1a1f3a',
          600: '#252d4a',
        }
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        mono: ['Courier Prime', 'monospace'],
        body: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
        'typing': 'typing 1s steps(40) infinite',
      },
      keyframes: {
        glow: {
          '0%': { 
            boxShadow: '0 0 5px #ff006e, 0 0 10px #ff006e, 0 0 15px #ff006e',
          },
          '100%': { 
            boxShadow: '0 0 10px #ff006e, 0 0 20px #ff006e, 0 0 30px #ff006e',
          },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        typing: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        'neon-pink': '0 0 10px #ff006e, 0 0 20px #ff006e',
        'neon-blue': '0 0 10px #00f5ff, 0 0 20px #00f5ff',
        'neon-green': '0 0 10px #00ff41, 0 0 20px #00ff41',
      },
    },
  },
  plugins: [],
}
