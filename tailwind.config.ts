import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#171716',
          elevated: '#1F1F1D',
          plate: '#262522',
          deep: '#10100F',
        },
        gold: {
          DEFAULT: '#B08A48',
          bright: '#C8A055',
          deep: '#6E5324',
          muted: '#8C6D36',
        },
        copper: {
          DEFAULT: '#75452E',
          bright: '#B86F4C',
          oxidized: '#4A5D52',
        },
        steel: {
          DEFAULT: '#77766F',
          brushed: '#A8A69D',
          dark: '#4A4944',
          border: '#3A3935',
        },
        ivory: {
          DEFAULT: '#E8E0D0',
          vellum: '#DFD5C3',
          bright: '#F4EFE4',
        },
        background: 'rgb(var(--bg-primary-rgb) / <alpha-value>)',
        foreground: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        plate: 'rgb(var(--bg-plate-rgb) / <alpha-value>)',
        muted: 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        accent: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        border: 'var(--border-machined)',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
      },
      borderRadius: {
        machined: '2px',
        plate: '4px',
      },
      boxShadow: {
        plate: 'inset 0 1px 0 0 rgba(232, 224, 208, 0.08), 0 8px 24px -4px rgba(0, 0, 0, 0.55)',
        recessed: 'inset 0 2px 6px rgba(0, 0, 0, 0.65), inset 0 0 0 1px rgba(119, 118, 111, 0.2)',
        brass: '0 0 0 1px rgba(176, 138, 72, 0.45), 0 6px 20px -2px rgba(176, 138, 72, 0.2)',
      },
      backgroundImage: {
        'brushed-metal':
          'repeating-linear-gradient(90deg, rgba(232, 224, 208, 0.015) 0px, rgba(232, 224, 208, 0.015) 1px, transparent 1px, transparent 3px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
