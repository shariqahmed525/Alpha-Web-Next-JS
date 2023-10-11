import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      keyframes: {
        'fir': {
          '0%': { opacity: '0', transform: 'translateX(4rem)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scroll-out': {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-200%)' },
        },
        'scroll-in': {
          '0%': { opacity: '0', transform: 'translateY(200%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'navbar-in': 'fir 0.5s cubic-bezier(.22,.61,.36,1)',
        'scroll-out': 'scroll-out 0.5s cubic-bezier(.22,.61,.36,1) 0s 1 normal forwards',
        'scroll-in': 'scroll-in 0.5s cubic-bezier(.22,.61,.36,1) 0s 1 normal forwards',
      }
    }
  },
  plugins: [],
}

export default config
