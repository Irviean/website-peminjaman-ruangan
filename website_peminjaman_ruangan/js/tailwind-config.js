/**
 * RuangKampus — Konfigurasi Tailwind (dimuat setelah cdn.tailwindcss.com)
 * Berisi: palet warna, bayangan, font, serta KEYFRAMES & ANIMASI interaktif
 * yang bisa langsung dipakai sebagai class, mis. `animate-float`, `animate-pop-in`.
 */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        navy: {
          950: '#020f3a', 900: '#03195b', 800: '#0a2285', 700: '#0b2cb1',
          600: '#1951fc', 500: '#3781fc', 100: '#e4f2fe', 50: '#f1f8ff'
        },
        cyan: {
          DEFAULT: '#1951fc', hover: '#0b2cb1', 50: '#F1F8FF', 100: '#E3F1FE', 200: '#CBE9FD',
          300: '#9CC5FD', 400: '#66B7FD', 500: '#1951fc', 600: '#0b2cb1', 700: '#03195b', 800: '#03195b'
        },
        amber: {
          DEFAULT: '#F59E0B', dark: '#D97706', 50: '#FFFBEB', 100: '#FEF3C7',
          500: '#F59E0B', 600: '#D97706', 700: '#B45309'
        },
        emerald: {
          DEFAULT: '#10B981', dark: '#059669', 50: '#ECFDF5', 100: '#D1FAE5',
          500: '#10B981', 600: '#059669'
        },
        rose: {
          DEFAULT: '#EF4444', dark: '#DC2626', 50: '#FEF2F2', 100: '#FEE2E2',
          500: '#EF4444', 600: '#DC2626'
        },
        /* Warna logo Politeknik Negeri Media Kreatif */
        brand: { purple: '#0b2cb1', orange: '#66b7fd', soft: '#eaf3ff', peach: '#e3f1fe' },
        surface: { bg: '#F8FAFC', card: '#FFFFFF', border: '#E2E8F0' }
      },
      boxShadow: {
        card: '0 4px 6px -1px rgba(3, 25, 91,.07), 0 2px 4px -2px rgba(3, 25, 91,.05)',
        elevated: '0 10px 25px -5px rgba(3, 25, 91,.1), 0 8px 10px -6px rgba(3, 25, 91,.06)',
        glow: '0 10px 30px -8px rgba(25, 81, 252,.55)',
        'glow-brand': '0 12px 30px -10px rgba(11, 44, 177,.55)'
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(.34,1.56,.64,1)',
        smooth: 'cubic-bezier(.16,1,.3,1)'
      },
      keyframes: {
        'fade-in':       { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'fade-in-up':    { '0%': { opacity: 0, transform: 'translateY(14px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        'slide-in-right':{ '0%': { opacity: 0, transform: 'translateX(36px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        'slide-in-left': { '0%': { opacity: 0, transform: 'translateX(-36px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        'zoom-in':       { '0%': { opacity: 0, transform: 'scale(.94)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        'pop-in':        { '0%': { opacity: 0, transform: 'scale(.6)' }, '70%': { transform: 'scale(1.08)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        float:           { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        blob:            { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '33%': { transform: 'translate(30px,-24px) scale(1.12)' }, '66%': { transform: 'translate(-22px,18px) scale(.92)' } },
        wiggle:          { '0%,100%': { transform: 'rotate(-6deg)' }, '50%': { transform: 'rotate(6deg)' } },
        'pulse-ring':    { '0%': { boxShadow: '0 0 0 0 rgba(25, 81, 252,.5)' }, '100%': { boxShadow: '0 0 0 16px rgba(25, 81, 252,0)' } },
        'gradient-x':    { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        shimmer:         { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'bar-sweep':     { '0%': { transform: 'translateX(-100%)' }, '60%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(100%)' } },
        'check-draw':    { '0%': { strokeDashoffset: 30 }, '100%': { strokeDashoffset: 0 } }
      },
      animation: {
        'fade-in': 'fade-in .35s ease-out both',
        'fade-in-up': 'fade-in-up .5s cubic-bezier(.16,1,.3,1) both',
        'slide-in-right': 'slide-in-right .45s cubic-bezier(.16,1,.3,1) both',
        'slide-in-left': 'slide-in-left .45s cubic-bezier(.16,1,.3,1) both',
        'zoom-in': 'zoom-in .4s cubic-bezier(.16,1,.3,1) both',
        'pop-in': 'pop-in .45s cubic-bezier(.34,1.56,.64,1) both',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        blob: 'blob 14s ease-in-out infinite',
        wiggle: 'wiggle .5s ease-in-out',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'bar-sweep': 'bar-sweep .7s cubic-bezier(.65,0,.35,1) both',
        'check-draw': 'check-draw .5s ease-out .15s both'
      }
    }
  }
};
