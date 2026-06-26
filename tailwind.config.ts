import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        arctic:    '#F1F6F4',
        mint:      '#D9E8E2',
        forsythia: '#FFC801',
        saffron:   '#FF9932',
        nocturnal: '#114C5A',
        noir:      '#172B36',
      },
      fontFamily: {
        mono: ['var(--font-jetbrains)', 'monospace'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      gridTemplateColumns: {
        bento: 'repeat(4, 1fr)',
      },
      keyframes: {
        fadeSlideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
      animation: {
        'fade-slide-up': 'fadeSlideUp var(--dur-layout-max) var(--ease-out) both',
        'fade-in':       'fadeIn var(--dur-layout) var(--ease-out) both',
      },
    },
  },
  plugins: [],
}

export default config
