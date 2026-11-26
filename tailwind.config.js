/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'law-black': '#0a0a0a',
        'law-dark': '#1a1a1a',
        'law-royal': '#1e3a8a',
        'law-royal-light': '#3b82f6',
        'law-gold': '#fbbf24',
        'law-gold-light': '#fcd34d',
        'law-gold-dark': '#f59e0b',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.8s ease-in',
        '3d-rotate': 'rotate3d 10s linear infinite',
        'parallax': 'parallax 20s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.3)' 
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(251, 191, 36, 0.8), 0 0 60px rgba(251, 191, 36, 0.5)' 
          },
        },
        slideUp: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(30px)' 
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)' 
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        rotate3d: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
        parallax: {
          '0%, 100%': { transform: 'translateX(0px) translateY(0px)' },
          '25%': { transform: 'translateX(20px) translateY(-10px)' },
          '50%': { transform: 'translateX(-10px) translateY(20px)' },
          '75%': { transform: 'translateX(-20px) translateY(-20px)' },
        },
      },
      boxShadow: {
        '3d': '0 20px 40px rgba(0, 0, 0, 0.3), 0 10px 20px rgba(0, 0, 0, 0.2)',
        '3d-gold': '0 20px 40px rgba(251, 191, 36, 0.3), 0 10px 20px rgba(251, 191, 36, 0.2)',
        '3d-blue': '0 20px 40px rgba(30, 58, 138, 0.3), 0 10px 20px rgba(30, 58, 138, 0.2)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.37)',
        'glow-gold': '0 0 20px rgba(251, 191, 36, 0.5)',
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.5)',
      },
      backdropBlur: {
        'glass': '12px',
      },
      perspective: {
        '3d': '1000px',
      },
      transform: {
        '3d-rotate-y': 'rotateY(15deg)',
        '3d-rotate-x': 'rotateX(15deg)',
        'preserve-3d': 'preserve-3d',
      },
    },
  },
  plugins: [],
}
