/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans KR"', 'sans-serif'],
      },
      colors: {
        ballot: {
          edu: '#d1fae5',       // 교육감 - 연두색
          gov: '#ffffff',        // 시도지사 - 흰색
          dc: '#fef9c3',         // 자치구청장 - 크림/계란색
          pl: '#fce7f3',         // 지역구 시도의원 - 연분홍
          la: '#e2e8f0',         // 지역구 구의원 - 스카이그레이
          pp: '#e0f2fe',         // 비례 시도의원 - 하늘색
          lp: '#faf5eb',         // 비례 구의원 - 연미색
        }
      },
      keyframes: {
        stamp: {
          '0%':   { transform: 'scale(3) rotate(-10deg)', opacity: '0' },
          '40%':  { transform: 'scale(0.9) rotate(2deg)',  opacity: '1' },
          '60%':  { transform: 'scale(1.05) rotate(-1deg)' },
          '100%': { transform: 'scale(1) rotate(0deg)',    opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(60px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        slideIn: {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',      opacity: '1' },
        },
        foldIn: {
          '0%':   { transform: 'scaleY(1)',   opacity: '1' },
          '50%':  { transform: 'scaleY(0.1)', opacity: '0.5' },
          '100%': { transform: 'scaleY(0)',   opacity: '0' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        drop: {
          '0%':   { transform: 'translateY(-20px)', opacity: '0' },
          '60%':  { transform: 'translateY(8px)',   opacity: '1' },
          '100%': { transform: 'translateY(0)',      opacity: '1' },
        },
      },
      animation: {
        stamp:   'stamp 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards',
        slideUp: 'slideUp 0.5s ease-out forwards',
        slideIn: 'slideIn 0.4s ease-out forwards',
        foldIn:  'foldIn 0.6s ease-in forwards',
        fadeIn:  'fadeIn 0.4s ease-out forwards',
        drop:    'drop 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
}
