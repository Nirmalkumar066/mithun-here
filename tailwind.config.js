/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#05060A',
          900: '#0A0C14',
          800: '#10131F',
          700: '#171B2B',
        },
        mist: {
          50: '#F7F8FC',
          100: '#EEF0F8',
          200: '#DCE0EE',
        },
        nexus: {
          violet: '#7C5CFF',
          cyan: '#22D3EE',
          magenta: '#FF3EA5',
          soft: '#8B7CFF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'nexus-gradient': 'linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)',
        'nexus-gradient-soft': 'linear-gradient(135deg, rgba(124,92,255,0.15) 0%, rgba(34,211,238,0.15) 100%)',
        'nexus-radial': 'radial-gradient(circle at 50% 0%, rgba(124,92,255,0.25), transparent 60%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.37)',
        glow: '0 0 40px rgba(124,92,255,0.35)',
        'glow-cyan': '0 0 40px rgba(34,211,238,0.3)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: 0.4 },
          '50%': { opacity: 1 },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
