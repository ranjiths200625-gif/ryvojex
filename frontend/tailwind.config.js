/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ryvo: {
          black: '#08080D',
          dark: '#11111A',
          surface: '#161624',
          purple: '#6C3BFF',
          glow: '#9B72FF',
          silver: '#C5C5D0',
          white: '#FFFFFF',
          muted: '#9292A3',
        },
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'purple-radial':
          'radial-gradient(circle at center, rgba(108, 59, 255, 0.25) 0%, rgba(8, 8, 13, 0) 70%)',
        'purple-gradient':
          'linear-gradient(135deg, #6C3BFF 0%, #9B72FF 100%)',
        'card-glass':
          'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
      },
      boxShadow: {
        glow: '0 0 25px rgba(108, 59, 255, 0.35)',
        'glow-lg': '0 0 50px rgba(155, 114, 255, 0.28)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
