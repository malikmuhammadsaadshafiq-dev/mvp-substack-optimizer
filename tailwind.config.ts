import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#a78bfa',
        'accent-hover': '#8b5cf6',
        'bg-base': '#0a0a0a',
        'bg-raised': '#141414',
        'bg-overlay': '#1a1a1a',
        'bg-hover': '#1f1f1f',
        'bg-active': '#262626',
        'text-primary': '#ffffff',
        'text-secondary': 'rgba(255,255,255,0.7)',
        'text-tertiary': 'rgba(255,255,255,0.5)',
        'border-default': 'rgba(255,255,255,0.08)',
        'border-strong': 'rgba(255,255,255,0.15)',
        error: '#e5484d',
        warning: '#f0a000',
        success: '#30a46c',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      borderRadius: {
        '20': '20px',
      },
      transitionDuration: {
        '150': '150ms',
      },
    },
  },
  plugins: [],
}
export default config