/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-main': '#FFFAF5',
        'bg-card': '#FFFFFF',
        'bg-input': '#FFF3EA',
        'bg-selected': '#FFF3EA',
        'bg-premium': '#FFF3EA',
        'bg-topbar': '#FFFAF5',
        primary: {
          DEFAULT: '#FF6B00',
          dark: '#CC5500',
          light: '#FFD4A8'
        },
        ink: {
          black: '#1A1A1A',
          dark: '#3D3D3D',
          muted: '#888888',
          border: '#F0E8DF',
          filled: '#FFE8D4'
        }
      },
      fontFamily: {
        lora: ['Lora', 'Georgia', 'serif'],
        inter: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        btn: '0 4px 20px rgba(255,107,0,0.30)',
        'glow-sm': '0 0 10px rgba(255,107,0,0.35)',
        'glow-lg': '0 0 28px rgba(255,107,0,0.55)'
      },
      borderRadius: {
        card: '16px',
        input: '16px'
      },
      keyframes: {
        drawLine: {
          '0%': { strokeDashoffset: 'var(--path-length, 1000)' },
          '100%': { strokeDashoffset: '0' }
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(12px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,107,0,0.45)' },
          '50%': { boxShadow: '0 0 0 18px rgba(255,107,0,0)' }
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 }
        },
        slideUpSheet: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' }
        },
        typingDot: {
          '0%, 60%, 100%': { transform: 'translateY(0)', opacity: 0.5 },
          '30%': { transform: 'translateY(-4px)', opacity: 1 }
        },
        codeBoxPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' }
        }
      },
      animation: {
        fadeUp: 'fadeUp 0.2s ease-out both',
        glowPulse: 'glowPulse 3s ease-in-out infinite',
        slideInRight: 'slideInRight 0.3s ease-out both',
        slideUpSheet: 'slideUpSheet 0.35s cubic-bezier(0.32,0.72,0,1) both',
        typingDot: 'typingDot 1.2s ease-in-out infinite',
        codeBoxPop: 'codeBoxPop 0.2s ease-out both'
      }
    }
  },
  plugins: []
};
