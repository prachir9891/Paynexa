/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paynexa: {
          purple: '#4D06A6',
          purpleDark: '#36037A',
          purpleLight: '#6E27D9',
          purpleSoft: '#F3ECFF',
          coral: '#F15A29',
          coralDark: '#D94314',
          coralLight: '#FF7D52',
          coralSoft: '#FFF1EC',
          ink: '#140E29',
          slate: '#4A4366',
          muted: '#787094',
          surface: '#FAF8FF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        '3d-card': '0 24px 60px -15px rgba(77, 6, 166, 0.14), 0 8px 24px -8px rgba(241, 90, 41, 0.08)',
        '3d-purple': '0 20px 45px -12px rgba(77, 6, 166, 0.35)',
        '3d-coral': '0 20px 45px -12px rgba(241, 90, 41, 0.35)',
        'glass-light': '0 10px 35px -10px rgba(20, 14, 41, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'pulse-ring': 'pulseRing 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotateX(0deg)' },
          '50%': { transform: 'translateY(-14px) rotateX(4deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotateY(0deg)' },
          '50%': { transform: 'translateY(12px) rotateY(-5deg)' },
        },
        pulseRing: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
      },
    },
  },
  plugins: [],
};
