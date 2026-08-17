import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Night Crawler palette - dark, warm, alive
        ink: {
          950: '#0a0d14',
          900: '#111624',
          800: '#1a2033',
          700: '#242f4a',
          600: '#38414e'
        },
        neon: {
          amber: '#f3d19c',    // signage glow
          copper: '#d59563',   // primary accent
          mint: '#6b9a76',     // open now
          rose: '#e07a7a',     // closed / hot
          violet: '#8b6dd8'    // club energy
        },
        muted: {
          DEFAULT: '#9ca5b3',
          soft: '#746855'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(213, 149, 99, 0.35)',
        card: '0 8px 32px -8px rgba(0, 0, 0, 0.6)'
      },
      animation: {
        pulse: 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.6s ease-out both'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};

export default config;
